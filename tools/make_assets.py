#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Reflects the real lilac dark dashboard: hero minutes-saved number,
stat cards, automation-queue timeline and screening cards.
Demo numbers: 8 candidates, 11 queued actions, 94 min saved, 2 urgent.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
W, H = 1280, 800

BG = (18, 14, 31)
GLASS = (38, 30, 62)
GLASS2 = (30, 23, 52)
BORDER = (120, 96, 190)
LILAC = (196, 181, 253)
VIOLET = (139, 92, 246)
PINK = (240, 171, 252)
TEXT = (243, 239, 255)
MUTED = (169, 155, 201)

QUEUE = [
    ("URGENT 82", "Request documents", "Carla Mendes · Final · +8 min", PINK),
    ("URGENT 81", "Schedule interview", "Bruno Costa · Interview · +12 min", PINK),
    ("HIGH 79", "Schedule interview", "Ana Ribeiro · Screening · +12 min", LILAC),
    ("HIGH 75", "Request documents", "Elisa Rocha · Offer · +8 min", LILAC),
    ("HIGH 64", "Follow-up", "Felipe Alves · Screening · +6 min", VIOLET),
]
STATS = [("8", "Candidates"), ("11", "Queued actions"),
         ("2", "Urgent"), ("4", "Waiting 7+ days")]


def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    return ImageFont.truetype(f"/usr/share/fonts/truetype/dejavu/{name}", size)


def rounded(d, box, radius, fill, outline=None, width=1):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_frame(minutes, queue_shown, highlight=-1):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    # soft lilac glows
    for cx, cy, r, col in [(1120, -60, 340, (52, 34, 96)), (60, 300, 260, (42, 28, 80))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    d.rectangle([0, 0, W, H], outline=None)

    # header badge + language pills
    rounded(d, [48, 36, 330, 72], 18, GLASS, BORDER)
    d.text((66, 45), "ARA 1273 · LOCAL & PRIVATE", font=font(15, True), fill=LILAC)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 1010 + i * 74
        fill = VIOLET if i == 0 else GLASS
        rounded(d, [x, 36, x + 62, 72], 18, fill, BORDER)
        d.text((x + 17, 45), lang, font=font(16, True), fill=TEXT)

    d.text((48, 92), "Recruitment Assistant", font=font(46, True), fill=TEXT)
    d.text((48, 150), "Screening and scheduling automation queue — drafts only, nothing is sent",
           font=font(19), fill=MUTED)

    # hero minutes card
    rounded(d, [48, 196, 520, 392], 24, GLASS, BORDER, 2)
    d.text((76, 220), "ESTIMATED TIME SAVED IN THIS QUEUE", font=font(14, True), fill=MUTED)
    d.text((76, 248), str(minutes), font=font(104, True), fill=LILAC)
    d.text((76 + d.textlength(str(minutes), font=font(104, True)) + 16, 318),
           "minutes", font=font(24, True), fill=TEXT)

    # stat cards 2x2
    for i, (num, label) in enumerate(STATS):
        x = 548 + (i % 2) * 348
        y = 196 + (i // 2) * 104
        rounded(d, [x, y, x + 332, y + 92], 20, GLASS2, BORDER)
        d.text((x + 24, y + 14), num, font=font(40, True), fill=(233, 213, 255))
        d.text((x + 24, y + 60), label, font=font(16), fill=MUTED)

    # queue timeline
    d.text((48, 424), "Automation queue", font=font(26, True), fill=TEXT)
    d.line([84, 478, 84, 478 + queue_shown * 58], fill=VIOLET, width=3)
    for i in range(queue_shown):
        tag, action, meta, col = QUEUE[i]
        y = 466 + i * 58
        fill = (58, 42, 96) if i == highlight else GLASS2
        rounded(d, [118, y, 1232, y + 50], 16, fill, BORDER)
        d.ellipse([72, y + 13, 96, y + 37], fill=BG, outline=col, width=4)
        tw = d.textlength(tag, font=font(14, True)) + 28
        rounded(d, [140, y + 11, 140 + tw, y + 39], 14, (74, 54, 128))
        d.text((154, y + 17), tag, font=font(14, True), fill=TEXT)
        d.text((160 + tw, y + 13), action, font=font(19, True), fill=TEXT)
        d.text((1232 - d.textlength(meta, font=font(16)) - 22, y + 15),
               meta, font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(94, 5, highlight=0).save(ASSETS / "print.png")

    frames = []
    steps = [0, 14, 28, 42, 56, 68, 78, 86, 91, 94, 94, 94]
    for i, minutes in enumerate(steps):
        shown = min(5, 1 + i // 2)
        frames.append(draw_frame(minutes, shown, highlight=i % 5))
    frames[0].save(
        ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
        duration=420, loop=0, optimize=True,
    )
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
