"""Generate Terminal Forge app icons + Partner Center / APPX tile assets."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
APPX = ROOT / "electron" / "buildResources" / "appx"
LOGOS = ROOT / "store-submission" / "images" / "logos"

BG = (5, 8, 6)
GREEN = (103, 245, 47)
STEEL = (217, 226, 220)
LINE = (59, 98, 68)

for d in (PUBLIC, APPX, LOGOS):
    d.mkdir(parents=True, exist_ok=True)


def draw_mark(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), BG + (255,))
    draw = ImageDraw.Draw(img)
    pad = size * 0.14
    # outer rounded square
    draw.rounded_rectangle(
        [pad * 0.35, pad * 0.35, size - pad * 0.35, size - pad * 0.35],
        radius=size * 0.16,
        outline=LINE,
        width=max(2, size // 48),
    )
    # terminal window
    x0, y0 = pad, pad * 1.05
    x1, y1 = size - pad, size - pad * 0.95
    draw.rounded_rectangle([x0, y0, x1, y1], radius=size * 0.06, outline=GREEN, width=max(2, size // 40))
    # prompt chevron >
    cx = x0 + size * 0.18
    cy = (y0 + y1) / 2
    s = size * 0.11
    draw.line([(cx, cy - s), (cx + s, cy), (cx, cy + s)], fill=STEEL, width=max(3, size // 28))
    # underscore
    ux0 = cx + s * 1.35
    uy = cy + s * 0.55
    draw.line([(ux0, uy), (ux0 + size * 0.22, uy)], fill=GREEN, width=max(3, size // 28))
    return img


def fit(img: Image.Image, w: int, h: int) -> Image.Image:
    canvas = Image.new("RGB", (w, h), BG)
    side = min(w, h)
    tile = img.resize((side, side), Image.Resampling.LANCZOS).convert("RGBA")
    canvas.paste(tile, ((w - side) // 2, (h - side) // 2), tile)
    return canvas


def main() -> None:
    master = draw_mark(1024)
    master.convert("RGB").save(PUBLIC / "icon-1024.png")
    for size, name in [(512, "icon-512.png"), (256, "icon.png"), (192, "icon-192.png")]:
        master.resize((size, size), Image.Resampling.LANCZOS).convert("RGB").save(PUBLIC / name)
        print("public", name)

    build_res = ROOT / "electron" / "buildResources"
    build_res.mkdir(parents=True, exist_ok=True)
    ico_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    ico = master.resize((256, 256), Image.Resampling.LANCZOS)
    for dest in (PUBLIC / "icon.ico", build_res / "icon.ico"):
        ico.save(dest, sizes=ico_sizes)
        print("icon", dest.relative_to(ROOT))

    # favicon svg already separate; also png
    master.resize((64, 64), Image.Resampling.LANCZOS).save(PUBLIC / "favicon.png")

    # APPX tiles — required to avoid Electron default atom / 10.1.1.11
    specs = {
        "StoreLogo.png": (50, 50),
        "Square44x44Logo.png": (44, 44),
        "Square150x150Logo.png": (150, 150),
        "Wide310x150Logo.png": (310, 150),
    }
    for name, (w, h) in specs.items():
        fit(master, w, h).save(APPX / name)
        print("appx", name, w, h)

    # Partner Center store logos
    fit(master, 300, 300).save(LOGOS / "01-app-tile-300x300.png")
    fit(master, 1080, 1080).save(LOGOS / "02-box-art-1x1-1080.png")
    fit(master, 2160, 2160).save(LOGOS / "03-box-art-1x1-2160.png")
    fit(master, 150, 150).save(LOGOS / "04-tile-icon-150x150.png")

    # posters 2:3
    for w, h, name in [(720, 1080, "05-poster-2x3-720x1080.png"), (1440, 2160, "06-poster-2x3-1440x2160.png")]:
        canvas = Image.new("RGB", (w, h), BG)
        side = int(min(w * 0.72, h * 0.42))
        tile = master.resize((side, side), Image.Resampling.LANCZOS).convert("RGBA")
        canvas.paste(tile, ((w - side) // 2, int(h * 0.14)), tile)
        draw = ImageDraw.Draw(canvas)
        title = "TERMINAL FORGE"
        # simple centered title without font dependency issues
        draw.text(((w - len(title) * (w // 28)) // 2, int(h * 0.62)), title, fill=GREEN)
        canvas.save(LOGOS / name)
        print("logo", name)

    print("DONE")


if __name__ == "__main__":
    main()
