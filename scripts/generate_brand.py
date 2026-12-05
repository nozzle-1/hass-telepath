"""Render the MDI thought-bubble-outline SVG as transparent HA brand PNGs.

Run with: uv run --with cairosvg python scripts/generate_brand.py
Requires CairoSVG and native Cairo; neither is needed at runtime.
"""

from pathlib import Path
import xml.etree.ElementTree as ET

from cairosvg import svg2png

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "frontend/src/assets/telepath.svg"
DESTINATION = ROOT / "custom_components/telepath/brand"


def main():
    DESTINATION.mkdir(parents=True, exist_ok=True)
    for dark in (False, True):
        svg = ET.parse(SOURCE).getroot()
        svg.set("fill", "#9bd4d8" if dark else "#176b73")
        for size in (256, 512):
            prefix = "dark_" if dark else ""
            suffix = "@2x" if size == 512 else ""
            png = svg2png(bytestring=ET.tostring(svg), output_width=size, output_height=size)
            for kind in ("icon", "logo"):
                (DESTINATION / f"{prefix}{kind}{suffix}.png").write_bytes(png)


if __name__ == "__main__":
    main()
