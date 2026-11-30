"""Remove customer and financial details from public product screenshots."""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1] / "assets" / "products"
REGIONS = {
    "syncmaster/flujo-real.png": [(610, 130, 850, 185), (950, 130, 1180, 185), (1250, 130, 1510, 185), (610, 425, 850, 485), (610, 735, 850, 795)],
    "conciliador/dashboard-real.png": [(45, 480, 1560, 510), (45, 550, 1560, 660), (45, 845, 350, 905), (45, 195, 1550, 245), (45, 345, 1550, 400)],
    "conciliador/conciliacion-real.png": [(20, 70, 1620, 140), (25, 460, 1620, 530), (0, 670, 1640, 1006)],
    "documentos/editor-real.png": [(560, 170, 1050, 425)],
}

for name, regions in REGIONS.items():
    path = ROOT / name
    image = Image.open(path).convert("RGB")
    for box in regions:
        image.paste(image.crop(box).filter(ImageFilter.GaussianBlur(radius=18)), box)
    image.save(path, optimize=True)
