#!/usr/bin/env python3
"""Render the Open Graph cards into public/.

Every card uses the site's visual system: near-black canvas, fine starfield,
an eclipse ring with a gold rim and blue light streaks, glass panels, a flat
gold pill and uppercase Space Grotesk display type.

  og.png         1200x630   home card, for 1.91:1 and 2:1 feeds
  og-square.png  1200x1200  home card, for placements that crop to 1:1
  og/<slug>.png  1200x630   one per case study, with its cover in a glass panel

Usage:
    python3 scripts/make-share-cards.py [--out DIR]

Requires Pillow (`pip install Pillow`) and network access the first time, to
download the fonts into .font-cache/ (gitignored).
"""

import argparse
import math
import os
import random
import re
import sys
import urllib.request

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, '.font-cache')

# Render at 2x and downsample, so circles, arcs and small type stay smooth.
S = 2

BG = (5, 7, 12)
INK = (242, 238, 229)
MUTED = (154, 162, 178)
GOLD = (232, 181, 106)
GOLD_SOFT = (255, 240, 212)
GOLD_DEEP = (185, 120, 46)
BLUE = (86, 160, 255)
ICE = (214, 235, 255)
GLASS = (16, 22, 36)
PILL_TEXT = (10, 12, 16)

# Copy that lives in components/sections/Hero.tsx and lib/site.ts.
HEADLINE_LINES = [
    [('FRONT-END', INK)],
    [('DEVELOPER', INK)],
    [('IN ', INK), ('ONTARIO,', GOLD)],
    [('CANADA.', INK)],
]

STATS = [('IN SOFTWARE', '2 YRS'), ('PROJECTS SHIPPED', '23')]

RIM_STOPS = [
    (0.0, (111, 180, 255)),
    (0.25, (169, 210, 255)),
    (0.5, (255, 230, 189)),
    (0.75, GOLD),
    (1.0, GOLD_DEEP),
]

FONT_SPECS = {
    'space-grotesk': 'Space+Grotesk:wght@400;500;600;700',
    'rubik': 'Rubik:wght@400;500;600',
}


def read_site():
    """Pull the name, role, brand and URL out of lib/site.ts."""
    source = open(os.path.join(ROOT, 'lib', 'site.ts'), encoding='utf-8').read()
    wanted = {'name': None, 'role': None, 'brand': None, 'url': None, 'location': None}
    for key in wanted:
        match = re.search(rf"{key}:\s*'([^']*)'", source)
        if not match:
            sys.exit(f'could not find {key} in lib/site.ts')
        wanted[key] = match.group(1)
    return wanted


def ensure_fonts():
    os.makedirs(CACHE, exist_ok=True)
    for name, query in FONT_SPECS.items():
        path = os.path.join(CACHE, f'{name}.ttf')
        if os.path.exists(path):
            continue
        css_request = urllib.request.Request(
            f'https://fonts.googleapis.com/css?family={query}',
            headers={'User-Agent': ''},
        )
        css = urllib.request.urlopen(css_request).read().decode()
        url = re.findall(r'url\((https://[^)]+\.ttf)\)', css)[0]
        with open(path, 'wb') as handle:
            handle.write(urllib.request.urlopen(url).read())
        print(f'downloaded {name}')


FONT_CACHE = {}


def font(name, size, weight=400):
    """A font at `size` px in card units; the image itself is drawn at 2x."""
    key = (name, size, weight)
    if key not in FONT_CACHE:
        face = ImageFont.truetype(os.path.join(CACHE, f'{name}.ttf'), int(round(size * S)))
        if weight:
            try:
                face.set_variation_by_axes([weight])
            except Exception:
                pass
        FONT_CACHE[key] = face
    return FONT_CACHE[key]


def u(value):
    return int(round(value * S))


def rgba(color, alpha=255):
    return color + (alpha,)


def mix(a, b, t):
    return tuple(int(round(x + (y - x) * t)) for x, y in zip(a, b))


def text_width(draw, text, face):
    """Text width in card units."""
    return draw.textlength(text, font=face) / S


def tracked_width(draw, text, face, spacing):
    return sum(text_width(draw, ch, face) for ch in text) + spacing * max(0, len(text) - 1)


def draw_tracked(draw, x, y, text, face, fill, spacing):
    """Left-aligned tracked text; x, y, spacing in card units."""
    cx = u(x)
    for char in text:
        draw.text((cx, u(y)), char, font=face, fill=fill)
        cx += draw.textlength(char, font=face) + u(spacing)


def draw_tracked_centered(draw, x, center_y, text, face, fill, spacing):
    """Tracked text vertically centred on `center_y`; x in card units."""
    box = draw.textbbox((0, 0), 'H', font=face)
    height = box[3] - box[1]
    top = u(center_y) - height / 2 - box[1]
    cx = u(x)
    for char in text:
        draw.text((cx, top), char, font=face, fill=fill)
        cx += draw.textlength(char, font=face) + u(spacing)


def wrap(draw, text, face, width):
    lines, current = [], ''
    for word in text.split():
        trial = f'{current} {word}'.strip()
        if not current or text_width(draw, trial, face) <= width:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_tokens(draw, lines, width, start=110, floor=38, name='space-grotesk', weight=700):
    """Largest size at which every token line fits the column."""
    size = start
    while size > floor:
        face = font(name, size, weight)
        if all(sum(text_width(draw, text, face) for text, _ in line) <= width for line in lines):
            return size, face
        size -= 1
    return floor, font(name, floor, weight)


def fit_block(draw, text, width, max_lines=3, start=84, floor=40, name='space-grotesk', weight=700):
    """Largest size at which a wrapped title fits `max_lines`."""
    size = start
    while size > floor:
        face = font(name, size, weight)
        lines = wrap(draw, text, face, width)
        if len(lines) <= max_lines and all(text_width(draw, line, face) <= width for line in lines):
            return face, lines
        size -= 2
    face = font(name, floor, weight)
    return face, wrap(draw, text, face, width)[:max_lines]


class Board:
    """A supersampled RGBA canvas with the shared starfield helpers."""

    def __init__(self, width, height, seed):
        self.w, self.h = width, height
        self.img = Image.new('RGBA', (u(width), u(height)), rgba(BG))
        self.rng = random.Random(seed)

    def layer(self):
        return Image.new('RGBA', self.img.size, (0, 0, 0, 0))

    def flatten(self, layer):
        self.img = Image.alpha_composite(self.img, layer)

    def finish(self):
        return self.img.convert('RGB').resize((self.w, self.h), Image.LANCZOS)


def stars(board, count):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    for _ in range(count):
        x = board.rng.uniform(0, board.w)
        y = board.rng.uniform(0, board.h)
        radius = board.rng.choice([0.45, 0.55, 0.65, 0.8, 1.0, 1.2, 1.5]) * board.rng.uniform(0.85, 1.1)
        alpha = int(255 * board.rng.uniform(0.18, 0.82))
        pick = board.rng.random()
        color = INK if pick < 0.9 else (GOLD if pick < 0.96 else BLUE)
        draw.ellipse(
            [u(x - radius), u(y - radius), u(x + radius), u(y + radius)],
            fill=rgba(color, alpha),
        )
    board.flatten(layer)


def glow(board, x, y, radius, color, peak=0.9, steps=28):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    for step in range(steps, 0, -1):
        t = step / steps
        r = radius * t
        alpha = int(255 * peak * (1 - t) ** 2.2)
        if alpha <= 0:
            continue
        draw.ellipse([u(x - r), u(y - r), u(x + r), u(y + r)], fill=rgba(color, alpha))
    board.flatten(layer)


def bezier(p0, p1, p2, p3, steps=90):
    points = []
    for index in range(steps + 1):
        t = index / steps
        mt = 1 - t
        x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0]
        y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1]
        points.append((x, y))
    return points


def streak(board, points, color, width, peak_alpha, from_start=0.25):
    """A light streak that fades in from the left and out to the right."""
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    total = len(points) - 1
    for index in range(total):
        t = index / total
        if t < from_start:
            alpha = peak_alpha * (t / from_start) ** 0.8
        else:
            alpha = peak_alpha * (1 - (t - from_start) / (1 - from_start)) ** 0.9
        value = int(255 * max(0.0, min(1.0, alpha)))
        if value <= 1:
            continue
        p0, p1 = points[index], points[index + 1]
        draw.line(
            [(u(p0[0]), u(p0[1])), (u(p1[0]), u(p1[1]))],
            fill=rgba(color, value),
            width=max(1, u(width)),
        )
    board.flatten(layer)


def rim_color(t):
    t = max(0.0, min(1.0, t))
    for index in range(len(RIM_STOPS) - 1):
        a_pos, a_col = RIM_STOPS[index]
        b_pos, b_col = RIM_STOPS[index + 1]
        if a_pos <= t <= b_pos:
            span = b_pos - a_pos or 1
            return mix(a_col, b_col, (t - a_pos) / span)
    return RIM_STOPS[-1][1]


def rim_stroke(board, cx, cy, radius, width, alpha=255, steps=180):
    """A circle stroked with the theme gradient: cool blue left, warm gold right."""
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    for index in range(steps):
        a0 = 2 * math.pi * index / steps
        a1 = 2 * math.pi * (index + 1.3) / steps
        t0 = (math.cos(a0) + 1) / 2
        color = rim_color(t0)
        p0 = (u(cx + radius * math.cos(a0)), u(cy + radius * math.sin(a0)))
        p1 = (u(cx + radius * math.cos(a1)), u(cy + radius * math.sin(a1)))
        draw.line([p0, p1], fill=rgba(color, alpha), width=max(1, u(width)))
    board.flatten(layer)


def orbit_ring(board, cx, cy, rx, ry, tilt_deg, color, alpha, width):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    tilt = math.radians(tilt_deg)
    cos_t, sin_t = math.cos(tilt), math.sin(tilt)
    points = []
    for index in range(181):
        angle = 2 * math.pi * index / 180
        ex, ey = rx * math.cos(angle), ry * math.sin(angle)
        points.append((u(cx + ex * cos_t - ey * sin_t), u(cy + ex * sin_t + ey * cos_t)))
    draw.line(points, fill=rgba(color, int(255 * alpha)), width=max(1, u(width)), joint='curve')
    board.flatten(layer)


def orbit_arc(board, cx, cy, radius, start_deg, sweep_deg, color, alpha, width):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    steps = max(8, int(abs(sweep_deg) * 1.4))
    points = []
    for index in range(steps + 1):
        angle = math.radians(start_deg + sweep_deg * index / steps)
        points.append((u(cx + radius * math.cos(angle)), u(cy + radius * math.sin(angle))))
    draw.line(points, fill=rgba(color, int(255 * alpha)), width=max(1, u(width)), joint='curve')
    cap = max(1, u(width) // 2)
    for px, py in (points[0], points[-1]):
        draw.ellipse([px - cap, py - cap, px + cap, py + cap], fill=rgba(color, int(255 * alpha)))
    board.flatten(layer)


def spark(board, x, y, radius, color, alpha=0.9):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    draw.ellipse(
        [u(x - radius), u(y - radius), u(x + radius), u(y + radius)],
        fill=rgba(color, int(255 * alpha)),
    )
    board.flatten(layer)


def eclipse(board, cx, cy, radius, orbits=True, seed_shift=0):
    """The focal ring: orbital arcs behind, dark disc, gradient rim, two flares."""
    if orbits:
        orbit_ring(board, cx, cy, radius * 1.95, radius * 0.74, -16, GOLD, 0.42, 0.9)
        orbit_ring(board, cx, cy, radius * 1.78, radius * 0.96, 10, GOLD, 0.28, 0.8)
        orbit_ring(board, cx, cy, radius * 2.08, radius * 0.55, 4, BLUE, 0.22, 0.7)
        orbit_arc(board, cx, cy, radius * 1.5, 20, 58, GOLD, 0.75, 1.0)
        orbit_arc(board, cx, cy, radius * 1.34, 150, 46, BLUE, 0.7, 1.0)
        orbit_arc(board, cx, cy, radius * 1.12, -30, 36, GOLD, 0.55, 0.8)
        for angle, dist, color in ((38, 1.86, GOLD), (152, 1.62, BLUE), (64, 1.42, ICE), (205, 1.58, GOLD)):
            rad = math.radians(angle + seed_shift)
            spark(board, cx + radius * dist * math.cos(rad), cy + radius * dist * math.sin(rad),
                  1.5, color, 0.85)

    # Soft halo from the rim gradient
    rim_stroke(board, cx, cy, radius * 1.14, radius * 0.075, alpha=34)
    rim_stroke(board, cx, cy, radius * 1.045, radius * 0.034, alpha=88)

    # The pure dark disc
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    draw.ellipse([u(cx - radius), u(cy - radius), u(cx + radius), u(cy + radius)], fill=(0, 0, 0, 255))
    board.flatten(layer)

    # Crisp rim and its two thin echoes
    rim_stroke(board, cx, cy, radius, 2.6, alpha=255)
    rim_stroke(board, cx, cy, radius + 12, 1.0, alpha=96)
    rim_stroke(board, cx, cy, radius - 14, 0.8, alpha=60)

    # Flares where the rim faces the streaks
    glow(board, cx - radius, cy, radius * 0.17, ICE, peak=0.95)
    glow(board, cx + radius, cy, radius * 0.19, GOLD_SOFT, peak=0.95)
    spark(board, cx - radius, cy, 2.4, (242, 248, 255))
    spark(board, cx + radius, cy, 2.6, (255, 244, 222))


def glass_panel(board, x, y, w, h, radius=20):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    draw.rounded_rectangle(
        [u(x), u(y), u(x + w), u(y + h)],
        radius=u(radius),
        fill=rgba(GLASS, 216),
        outline=rgba(INK, 40),
        width=max(1, u(1.2)),
    )
    board.flatten(layer)


def pill(board, x, y, text, size=15, height=48, pad_x=24, tracking=2.1):
    draw = ImageDraw.Draw(board.img)
    face = font('rubik', size, 600)
    width = tracked_width(draw, text, face, tracking) + pad_x * 2
    layer = board.layer()
    draw_layer = ImageDraw.Draw(layer)
    draw_layer.rounded_rectangle(
        [u(x), u(y), u(x + width), u(y + height)],
        radius=u(11),
        fill=rgba(GOLD),
    )
    board.flatten(layer)
    text_draw = ImageDraw.Draw(board.img)
    draw_tracked_centered(text_draw, x + pad_x, y + height / 2, text, face, PILL_TEXT, tracking)
    return width


def wordmark(board, x, y, brand, size=14):
    layer = board.layer()
    draw = ImageDraw.Draw(layer)
    cx, cy = u(x + 11), u(y + 11)
    draw.ellipse([cx - u(10.4), cy - u(10.4), cx + u(10.4), cy + u(10.4)],
                 outline=rgba(GOLD, 140), width=max(1, u(1.0)))
    draw.ellipse([cx - u(5.6), cy - u(5.6), cx + u(5.6), cy + u(5.6)],
                 outline=rgba(GOLD), width=max(1, u(1.15)))
    draw.ellipse([cx - u(1.6), cy - u(1.6), cx + u(1.6), cy + u(1.6)], fill=rgba(GOLD))
    board.flatten(layer)

    text = ImageDraw.Draw(board.img)
    face = font('rubik', size, 600)
    draw_tracked_centered(text, x + 30, y + 11, brand.upper(), face, INK, 3.4)


def stat_cards(board, cards, x, y, w, h, gap):
    for index, (label, value) in enumerate(cards):
        left = x + index * (w + gap)
        glass_panel(board, left, y, w, h, radius=16)
        draw = ImageDraw.Draw(board.img)
        label_face = font('rubik', 10.5, 500)
        draw_tracked(draw, left + 16, y + 16, label, label_face, MUTED, 1.5)
        value_face = font('space-grotesk', 30, 600)
        draw.text((u(left + 16), u(y + h - 46)), value, font=value_face, fill=INK)
        # Small ring indicator
        layer = board.layer()
        ring_draw = ImageDraw.Draw(layer)
        rx, ry = u(left + w - 25), u(y + h - 25)
        ring_draw.ellipse([rx - u(8), ry - u(8), rx + u(8), ry + u(8)],
                          outline=rgba(GOLD, 70), width=max(1, u(1.0)))
        ring_draw.arc([rx - u(8), ry - u(8), rx + u(8), ry + u(8)], -90, 10,
                      fill=rgba(GOLD, 230), width=max(1, u(1.4)))
        ring_draw.ellipse([rx - u(1.6), ry - u(1.6), rx + u(1.6), ry + u(1.6)], fill=rgba(GOLD, 230))
        board.flatten(layer)


def home_streaks(board, cy_shift=0):
    """Blue light streaks sweeping in from the left toward the ring."""
    wisps = [
        ((-40, 486), (210, 480), (520, 560), (1260, 610), BLUE, 16, 0.10),
        ((-40, 500), (240, 504), (560, 580), (1260, 620), BLUE, 4.6, 0.26),
        ((-30, 514), (250, 518), (590, 600), (1260, 630), BLUE, 1.6, 0.82),
        ((-20, 470), (220, 468), (500, 544), (1240, 586), BLUE, 1.1, 0.6),
        ((40, 532), (280, 540), (620, 614), (1250, 646), BLUE, 2.2, 0.46),
        ((230, 560), (480, 580), (760, 640), (1220, 660), BLUE, 0.9, 0.32),
        ((90, 522), (330, 530), (620, 590), (1000, 610), ICE, 1.1, 0.5),
    ]
    for p0, p1, p2, p3, color, width, alpha in wisps:
        points = bezier(
            (p0[0], p0[1] + cy_shift),
            (p1[0], p1[1] + cy_shift),
            (p2[0], p2[1] + cy_shift),
            (p3[0], p3[1] + cy_shift),
        )
        streak(board, points, color, width, alpha)


def render_wide(site):
    board = Board(1200, 630, seed=11)
    stars(board, 230)

    cx, cy, radius = 930, 315, 200
    eclipse(board, cx, cy, radius)
    home_streaks(board, cy_shift=-10)

    wordmark(board, 72, 48, site['brand'])

    draw = ImageDraw.Draw(board.img)
    size, face = fit_tokens(draw, HEADLINE_LINES, 610, start=92, floor=40)
    y = 136
    for line in HEADLINE_LINES:
        x = 72
        for text, color in line:
            draw.text((u(x), u(y)), text, font=face, fill=color)
            x += text_width(draw, text, face)
        y += round(size * 0.93)

    pill_top = max(504, y + 20)
    pill(board, 72, pill_top, site['domain'].upper())
    footer = ImageDraw.Draw(board.img)
    draw_tracked(footer, 72, pill_top + 68, f"{site['name'].upper()}  ·  {site['location'].upper()}",
                 font('rubik', 12, 500), MUTED, 1.8)

    stat_cards(board, STATS, 764, 520, 172, 76, gap=12)
    return board.finish()


def render_square(site):
    side = 1200
    board = Board(side, side, seed=19)
    stars(board, 380)

    cx, cy, radius = 905, 345, 208
    eclipse(board, cx, cy, radius)
    home_streaks(board, cy_shift=80)

    wordmark(board, 80, 64, site['brand'], size=15)

    draw = ImageDraw.Draw(board.img)
    size, face = fit_tokens(draw, HEADLINE_LINES, 640, start=108, floor=42)
    y = 392
    for line in HEADLINE_LINES:
        x = 80
        for text, color in line:
            draw.text((u(x), u(y)), text, font=face, fill=color)
            x += text_width(draw, text, face)
        y += round(size * 0.93)

    tagline = 'I build web interfaces with React, Next.js and Tailwind CSS, from first sketch to deployed build.'
    body = ImageDraw.Draw(board.img)
    tag_face = font('rubik', 21, 400)
    ty = y + 26
    for line in wrap(body, tagline, tag_face, 560)[:2]:
        body.text((u(80), u(ty)), line, font=tag_face, fill=MUTED)
        ty += 30

    pill(board, 80, ty + 26, site['domain'].upper(), size=16, height=52)
    footer = ImageDraw.Draw(board.img)
    draw_tracked(footer, 80, 1078, f"{site['name'].upper()}  ·  {site['location'].upper()}",
                 font('rubik', 13, 500), MUTED, 2.0)

    stat_cards(board, STATS, 660, 1028, 236, 94, gap=14)
    return board.finish()


def read_studies():
    """Pull slug, title, kicker, year, stack and cover out of lib/case-studies.ts."""
    source = open(os.path.join(ROOT, 'lib', 'case-studies.ts'), encoding='utf-8').read()
    starts = list(re.finditer(r"\n {4}slug: '([a-z0-9-]+)',", source))
    studies = []

    for index, match in enumerate(starts):
        end = starts[index + 1].start() if index + 1 < len(starts) else len(source)
        block = source[match.start():end]

        def value(key):
            found = re.search(rf"{key}:\s*'((?:[^'\\]|\\.)*)'", block, re.S)
            return found.group(1).replace("\\'", "'") if found else ''

        stack_match = re.search(r'stack:\s*\[([^\]]*)\]', block, re.S)
        cover_match = re.search(r"cover:\s*\{\s*src:\s*'([^']+)'", block, re.S)
        studies.append({
            'slug': match.group(1),
            'title': value('title'),
            'kicker': value('kicker'),
            'year': value('year'),
            'stack': re.findall(r"'([^']*)'", stack_match.group(1)) if stack_match else [],
            'cover': cover_match.group(1) if cover_match else '',
        })

    return studies


def render_work_card(site, study):
    seed = sum(ord(char) for char in study['slug']) % 997 + 3
    board = Board(1200, 630, seed=seed)
    stars(board, 210)

    cx, cy, radius = 950, 198, 150
    eclipse(board, cx, cy, radius)

    # Streaks stay in the right half so the title column stays clean.
    wisps = [
        ((360, 330), (560, 322), (700, 420), (1260, 500), BLUE, 14, 0.10),
        ((390, 346), (580, 340), (720, 432), (1260, 514), BLUE, 4.2, 0.25),
        ((420, 358), (600, 356), (740, 446), (1260, 526), BLUE, 1.5, 0.8),
        ((440, 318), (610, 306), (760, 392), (1240, 466), BLUE, 1.0, 0.55),
        ((470, 384), (650, 382), (800, 468), (1250, 540), ICE, 1.0, 0.45),
    ]
    for p0, p1, p2, p3, color, width, alpha in wisps:
        streak(board, bezier(p0, p1, p2, p3), color, width, alpha, from_start=0.12)

    wordmark(board, 72, 48, site['brand'])

    draw = ImageDraw.Draw(board.img)
    kicker = f"{study['kicker'].upper()}  ·  {study['year']}".strip('  ·')
    draw_tracked(draw, 72, 144, kicker[:34], font('rubik', 13.5, 500), GOLD, 2.2)

    face, lines = fit_block(draw, study['title'].upper(), 600, max_lines=3, start=84, floor=40)
    y = 178
    for line in lines:
        draw.text((u(72), u(y)), line, font=face, fill=INK)
        y += round(face.size / S * 0.98)

    stack_face = font('rubik', 18, 400)
    sy = y + 18
    for line in wrap(draw, ' · '.join(study['stack'][:4]), stack_face, 560)[:2]:
        draw.text((u(72), u(sy)), line, font=stack_face, fill=MUTED)
        sy += 27

    pill(board, 72, 508, 'READ THE CASE STUDY')
    footer = ImageDraw.Draw(board.img)
    draw_tracked(footer, 72, 580, f"{site['domain']}/work/{study['slug']}",
                 font('rubik', 12.5, 400), MUTED, 0.4)

    # The cover in a glass panel at the lower right
    panel = (732, 356, 400, 236)
    glass_panel(board, panel[0], panel[1], panel[2], panel[3], radius=22)
    cover_path = os.path.join(ROOT, 'public', study['cover'].lstrip('/'))
    if study['cover'] and os.path.exists(cover_path):
        inner_w, inner_h = 376, 212
        shot = Image.open(cover_path).convert('RGB')
        fitted = ImageOps.fit(shot, (u(inner_w), u(inner_h)), Image.LANCZOS)
        mask = Image.new('L', (u(inner_w), u(inner_h)), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, u(inner_w) - 1, u(inner_h) - 1],
                                               radius=u(14), fill=255)
        board.img.paste(fitted, (u(panel[0] + 12), u(panel[1] + 12)), mask)

    return board.finish()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', default=os.path.join(ROOT, 'public'), help='output directory')
    args = parser.parse_args()

    site = read_site()
    site['domain'] = re.sub(r'^https?://', '', site['url']).rstrip('/')

    ensure_fonts()
    os.makedirs(args.out, exist_ok=True)

    for name, build in (('og.png', render_wide), ('og-square.png', render_square)):
        path = os.path.join(args.out, name)
        card = build(site)
        card.save(path, 'PNG', optimize=True)
        print(f'{path} {card.size[0]}x{card.size[1]} {os.path.getsize(path) // 1024} KB')

    work_dir = os.path.join(args.out, 'og')
    os.makedirs(work_dir, exist_ok=True)
    written = set()

    for study in read_studies():
        card = render_work_card(site, study)
        path = os.path.join(work_dir, f"{study['slug']}.png")
        card.save(path, 'PNG', optimize=True)
        written.add(os.path.basename(path))
        print(f'{path} {card.size[0]}x{card.size[1]} {os.path.getsize(path) // 1024} KB')

    for name in sorted(os.listdir(work_dir)):
        if name.endswith('.png') and name not in written:
            os.remove(os.path.join(work_dir, name))
            print(f'removed stale {name}')


if __name__ == '__main__':
    main()
