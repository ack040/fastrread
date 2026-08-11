#!/usr/bin/env python3
"""Generate the Fast Reads app icons.

Pure stdlib (zlib + struct) so it runs anywhere without Pillow.
Run from the repo root:  python3 scripts/make-icons.py
"""

import os
import struct
import zlib

BG = (20, 28, 51)        # #141c33
WORD = (255, 255, 255)
PIVOT = (255, 122, 69)   # #ff7a45
DIM = (255, 255, 255)
DIM_A = 0.30

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "icons")


def blend(dst, src, alpha):
    return tuple(round(d + (s - d) * alpha) for d, s in zip(dst, src))


class Canvas:
    def __init__(self, size):
        self.n = size
        self.px = [[(0, 0, 0, 0)] * size for _ in range(size)]

    def rounded_rect(self, x0, y0, x1, y1, radius, color, alpha=1.0):
        n = self.n
        for y in range(max(0, int(y0)), min(n, int(y1) + 1)):
            for x in range(max(0, int(x0)), min(n, int(x1) + 1)):
                # distance to the rounded corner region
                cx = min(max(x, x0 + radius), x1 - radius)
                cy = min(max(y, y0 + radius), y1 - radius)
                d = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
                if d > radius + 0.5:
                    continue
                a = alpha * min(1.0, max(0.0, radius + 0.5 - d))
                r, g, b, oa = self.px[y][x]
                base = (r, g, b) if oa else color
                self.px[y][x] = blend(base, color, a) + (max(oa, round(255 * a)),)

    def png(self, path):
        raw = bytearray()
        for row in self.px:
            raw.append(0)
            for (r, g, b, a) in row:
                raw += bytes((r, g, b, a))

        def chunk(tag, data):
            c = struct.pack(">I", len(data)) + tag + data
            return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

        header = struct.pack(">IIBBBBB", self.n, self.n, 8, 6, 0, 0, 0)
        blob = (b"\x89PNG\r\n\x1a\n"
                + chunk(b"IHDR", header)
                + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
                + chunk(b"IEND", b""))
        with open(path, "wb") as f:
            f.write(blob)


def draw(size, maskable=False):
    c = Canvas(size)
    s = size

    # Background: a rounded square, or a full bleed square for maskable icons.
    if maskable:
        c.rounded_rect(0, 0, s - 1, s - 1, 0, BG)
        pad = 0.11          # keep the artwork inside the safe circle
    else:
        c.rounded_rect(0, 0, s - 1, s - 1, s * 0.22, BG)
        pad = 0.0

    def scale(v):
        """Map a 0..1 design coordinate into the padded artwork area."""
        return (pad + v * (1 - 2 * pad)) * s

    def bar(x0, x1, ycentre, thickness, color, alpha=1.0):
        h = thickness * s * (1 - 2 * pad)
        y = scale(ycentre)
        c.rounded_rect(scale(x0), y - h / 2, scale(x1), y + h / 2, h / 2, color, alpha)

    # Two dim lines of "other text", one bright word, and the pivot letter.
    bar(0.28, 0.72, 0.28, 0.055, DIM, DIM_A)
    bar(0.24, 0.76, 0.72, 0.055, DIM, DIM_A)
    bar(0.13, 0.87, 0.50, 0.105, WORD)

    h = 0.105 * s * (1 - 2 * pad)
    y = scale(0.50)
    c.rounded_rect(scale(0.452), y - h / 2, scale(0.548), y + h / 2, h * 0.22, PIVOT)

    # Focus ticks above and below the pivot.
    for y0, y1 in ((0.385, 0.435), (0.565, 0.615)):
        c.rounded_rect(scale(0.484), scale(y0), scale(0.516), scale(y1), s * 0.008, PIVOT)

    return c


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, size, maskable in [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("apple-touch-icon.png", 180, False),
        ("icon-maskable-512.png", 512, True),
    ]:
        draw(size, maskable).png(os.path.join(OUT, name))
        print("wrote icons/" + name)
