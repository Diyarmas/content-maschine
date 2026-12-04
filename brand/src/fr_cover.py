import random, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1640, 624
YEL = (254, 200, 61)
NAVY = (30, 38, 70)
TEAL = (38, 166, 154)
ORANGE = (229, 87, 48)
BOLD = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"

src, out = sys.argv[1], sys.argv[2]
img = Image.new("RGB", (W, H), YEL)
d = ImageDraw.Draw(img)

# dezente Fragezeichen im Hintergrund
random.seed(7)
qf = ImageFont.truetype(BOLD, 70)
for x, y, s in [(70, 60, 70), (40, 420, 60), (520, 30, 55), (1000, 540, 60), (1500, 60, 80),
                (1560, 430, 65), (1300, 520, 50), (760, 520, 55), (1180, 40, 45), (300, 520, 50)]:
    f = ImageFont.truetype(BOLD, s)
    d.text((x, y), "?", font=f, fill=(245, 180, 40))

# Brandt im Kreis
R = 135
cx, cy = 520, 175
brandt = Image.open(src).convert("RGB").resize((2 * R, 2 * R))
mask = Image.new("L", (2 * R, 2 * R), 0)
ImageDraw.Draw(mask).ellipse((0, 0, 2 * R, 2 * R), fill=255)
d.ellipse((cx - R - 10, cy - R - 10, cx + R + 10, cy + R + 10), fill=NAVY)
img.paste(brandt, (cx - R, cy - R), mask)

# Titel
x0 = 700
tf = ImageFont.truetype(BOLD, 64)
d.text((x0, 40), "L'HEURE DES", font=tf, fill=NAVY)
d.text((x0, 108), "ÉNIGMES", font=tf, fill=NAVY)

# Pille
pf = ImageFont.truetype(BOLD, 28)
txt = "Une nouvelle énigme chaque jour"
tw = d.textlength(txt, font=pf)
py = 200
d.rounded_rectangle((x0, py, x0 + tw + 50, py + 50), radius=16, fill=TEAL)
d.text((x0 + 25, py + 5), txt, font=pf, fill="white")

sf = ImageFont.truetype(BOLD, 26)
d.text((x0, py + 64), "Logique · Mystère · Astuce", font=sf, fill=NAVY)

img.save(out, quality=95)
