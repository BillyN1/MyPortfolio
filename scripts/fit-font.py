"""Gives the narrow letters of rxnGlyph Mesa their own width.

The original sets I, 1 and the quotes in the same five columns as every other letter,
which leaves holes in words such as ACTIVITIES. This trims the empty columns, so that
one column separates all letters. The word space becomes three columns.

    python3 scripts/fit-font.py rxnGlyphMesa-Regular.ttf src/fonts/rxnGlyphMesa-Fitted.woff2

Needs fonttools and brotli. The result stays under the SIL OFL 1.1 of the original.
"""
import sys

from fontTools.ttLib import TTFont

COLUMN = 127
# glyph: (empty columns on its left, columns it really uses)
FIT = {"I": (1, 3), "one": (1, 3), "quotesingle": (3, 2), "quotedbl": (1, 3), "space": (0, 3)}

font = TTFont(sys.argv[1])
for name, (left, used) in FIT.items():
    glyph = font["glyf"][name]
    if glyph.numberOfContours:
        glyph.coordinates.translate((-left * COLUMN, 0))
        glyph.recalcBounds(font["glyf"])
    lsb = getattr(glyph, "xMin", 0)
    font["hmtx"][name] = ((used + 1) * COLUMN, lsb)

for record in font["name"].names:
    if record.nameID in (1, 3, 4, 6):
        gap = "" if record.nameID == 6 else " "
        record.string = record.toUnicode().replace("Mesa", f"Mesa{gap}Fitted")
font.flavor = "woff2"
font.save(sys.argv[2])
