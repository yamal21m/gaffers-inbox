"""《감독실 인박스》 PWA 아이콘 생성 (192/512 PNG)."""
from PIL import Image, ImageDraw

def make(size, out):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    s = size / 512.0
    # 배경 라운드 사각
    d.rounded_rectangle([0, 0, size, size], radius=int(112 * s), fill=(20, 46, 35, 255))
    # 방패
    shield = [(256, 74), (426, 126), (426, 262), (402, 330), (350, 392), (256, 440), (162, 392), (110, 330), (86, 262), (86, 126)]
    d.polygon([(x * s, y * s) for x, y in shield], fill=(30, 64, 51, 255))
    d.line([(x * s, y * s) for x, y in shield + [shield[0]]], fill=(201, 162, 75, 255), width=int(16 * s), joint="curve")
    # 물결 두 줄 (한강)
    def wave(y, color, w):
        pts = []
        for i in range(0, 101):
            t = i / 100.0
            x = 122 + (390 - 122) * t
            yy = y + (16 if (i // 12) % 2 == 0 else -16) * (1 - abs(2 * t - 1)) * 0.6
            pts.append((x * s, yy * s))
        d.line(pts, fill=color, width=int(w * s), joint="curve")
    wave(300, (244, 234, 210, 255), 20)
    wave(354, (201, 162, 75, 255), 16)
    # 공
    cx, cy, r = 256 * s, 196 * s, 44 * s
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(244, 234, 210, 255))
    d.polygon([(240 * s, 178 * s), (272 * s, 178 * s), (286 * s, 204 * s), (272 * s, 230 * s), (240 * s, 230 * s), (226 * s, 204 * s)], fill=(30, 64, 51, 255))
    img.save(out)

make(192, "icons/icon-192.png")
make(512, "icons/icon-512.png")
print("icons ok")
