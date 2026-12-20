"""
Post-processes the generated .pptx decks:
  1. Adds a fade transition to every slide.
  2. Adds a staggered fade-in build for content shapes (one click reveals the
     whole slide; shapes fade in top-to-bottom, ~180 ms apart).

Run after build-portfolio.ts:  python post_process.py
"""
import re
import shutil
import zipfile
from pathlib import Path
from xml.etree import ElementTree

OUT = Path(__file__).parent.parent / "portfolio-presentations"
DECKS = sorted(OUT.glob("*.pptx"))

FOOTER_Y_EMU = 6_400_000        # shapes starting below ~6.99" are footers -> skip
MAX_SHAPES = 16
STAGGER_MS = 180
DUR_MS = 400

TRANSITION = '<p:transition spd="med"><p:fade/></p:transition>'


def shape_inventory(xml: str):
    """Top-level shapes directly under spTree: (spid, y)."""
    shapes = []
    # spTree children we care about; blocks are flat (no nested groups in our decks)
    for m in re.finditer(r"<p:(sp|pic)>(.*?)</p:\1>", xml, re.S):
        block = m.group(2)
        idm = re.search(r'<p:cNvPr id="(\d+)"', block)
        offm = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"', block)
        if not idm or not offm:
            continue
        shapes.append((int(idm.group(1)), int(offm.group(2))))
    return shapes


def effect(spid: int, ids: list, delay: int, ntype: str) -> str:
    i1, i2, i3 = next(ids), next(ids), next(ids)
    return (
        f'<p:par><p:cTn id="{i1}" presetID="10" presetClass="entr" presetSubtype="0" '
        f'fill="hold" grpId="0" nodeType="{ntype}">'
        f'<p:stCondLst><p:cond delay="{delay}"/></p:stCondLst>'
        f"<p:childTnLst>"
        f'<p:set><p:cBhvr><p:cTn id="{i2}" dur="1" fill="hold">'
        f'<p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
        f"<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst>"
        f'</p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>'
        f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{i3}" dur="{DUR_MS}"/>'
        f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
        f"</p:childTnLst></p:cTn></p:par>"
    )


def timing_xml(shapes) -> str:
    ids = (i for i in range(5, 5 + 3 * len(shapes) + 10))
    effects = []
    for k, (spid, _y) in enumerate(shapes):
        ntype = "clickEffect" if k == 0 else "withEffect"
        effects.append(effect(spid, ids, k * STAGGER_MS, ntype))
    return (
        "<p:timing><p:tnLst><p:par>"
        '<p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
        '<p:seq concurrent="1" nextAc="seek">'
        '<p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
        '<p:par><p:cTn id="3" fill="hold">'
        '<p:stCondLst><p:cond delay="indefinite"/></p:stCondLst>'
        "<p:childTnLst>"
        '<p:par><p:cTn id="4" fill="hold">'
        '<p:stCondLst><p:cond delay="0"/></p:stCondLst>'
        f"<p:childTnLst>{''.join(effects)}</p:childTnLst>"
        "</p:cTn></p:par>"
        "</p:childTnLst></p:cTn></p:par>"
        "</p:childTnLst></p:cTn>"
        '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
        '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
        "</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>"
    )


def process_slide(xml: str) -> str:
    if "<p:timing>" in xml:
        return xml  # already processed
    shapes = [s for s in shape_inventory(xml) if s[1] < FOOTER_Y_EMU]
    shapes.sort(key=lambda s: (s[1], s[0]))
    shapes = shapes[:MAX_SHAPES]
    if not shapes:
        return xml
    inject = TRANSITION + timing_xml(shapes)
    # insert after clrMapOvr (schema order: cSld, clrMapOvr?, transition?, timing?)
    new_xml, count = re.subn(
        r"(<p:clrMapOvr[^>]*/>|<p:clrMapOvr>(?:(?!</p:clrMapOvr>).)*</p:clrMapOvr>)",
        r"\g<1>" + inject.replace("\\", "\\\\"),
        xml,
        count=1,
    )
    if count == 0:  # fallback: append before </p:sld>
        new_xml = xml.replace("</p:sld>", inject + "</p:sld>")
    return new_xml


def repack(src: Path, tmp: Path):
    with zipfile.ZipFile(src, "r") as zin:
        entries = [i for i in zin.infolist() if not i.is_dir()]
        # [Content_Types].xml must be the first entry
        entries.sort(key=lambda i: (i.filename != "[Content_Types].xml",))
        with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
            for info in entries:
                data = zin.read(info.filename)
                if re.fullmatch(r"ppt/slides/slide\d+\.xml", info.filename):
                    data = process_slide(data.decode("utf-8")).encode("utf-8")
                zout.writestr(info.filename, data)


def main():
    for deck in DECKS:
        tmp = deck.with_suffix(".tmp")
        repack(deck, tmp)
        # validate: every slide XML must be well-formed after injection
        with zipfile.ZipFile(tmp, "r") as z:
            for name in z.namelist():
                if re.fullmatch(r"ppt/slides/slide\d+\.xml", name):
                    ElementTree.fromstring(z.read(name))
        shutil.move(tmp, deck)
        n = sum(1 for name in zipfile.ZipFile(deck).namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", name))
        print(f"animated {deck.name}: {n} slides")
    print("done")


if __name__ == "__main__":
    main()
