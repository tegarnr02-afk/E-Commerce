#!/usr/bin/env python3
"""Generate branded flat-design SVG illustrations for Ibu Laut e-commerce."""
import os

OUT = "/home/claude/project/public/images"

# Brand palette (from tailwind.config.ts)
DEEP = "#00587A"
CORAL = "#FF7F50"
SEAWEED = "#2E8B57"
FOAM = "#F0F8FF"
WAVE = "#4682B4"
# extra warm accents that stay in-family with the ocean palette
AMBER = "#D98E3F"
CLAY = "#B5651D"
PLUM = "#7A5C61"

def grad_bg(gid, c1, c2):
    return f'''<defs>
    <linearGradient id="{gid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="100%" stop-color="{c2}"/>
    </linearGradient>
    <radialGradient id="{gid}-glow" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="400" rx="28" fill="url(#{gid})"/>
  <rect width="400" height="400" rx="28" fill="url(#{gid}-glow)"/>
  <circle cx="340" cy="60" r="90" fill="#FFFFFF" opacity="0.06"/>
  <circle cx="40" cy="360" r="110" fill="#FFFFFF" opacity="0.06"/>'''

def wrap(gid, c1, c2, icon_svg, label):
    body = grad_bg(gid, c1, c2)
    label_svg = ""
    if label:
        w = max(120, 18 * len(label))
        label_svg = f'''
  <g transform="translate(200,336)">
    <rect x="-{w/2}" y="-19" width="{w}" height="38" rx="19" fill="#FFFFFF" opacity="0.92"/>
    <text x="0" y="6" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" fill="{DEEP}">{label}</text>
  </g>'''
    return f'''<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  {body}
  <g transform="translate(200,175)">
    {icon_svg}
  </g>{label_svg}
</svg>'''

# ---------- icon drawing functions (centered at 0,0, roughly 200x200 box) ----------

def icon_fish(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M -95 0 C -60 -55 10 -70 70 -30 C 95 -14 95 14 70 30 C 10 70 -60 55 -95 0 Z" opacity="0.95"/>
      <path d="M 70 -30 L 118 -55 L 100 0 L 118 55 L 70 30 Z"/>
      <circle cx="-55" cy="-8" r="8" fill="{DEEP}"/>
      <path d="M -20 -6 C 0 -18 25 -18 40 -6 C 25 6 0 6 -20 -6 Z" fill="{DEEP}" opacity="0.35"/>
    </g>'''

def icon_can(color="#FFFFFF"):
    return f'''
    <g>
      <rect x="-58" y="-70" width="116" height="140" rx="14" fill="{color}"/>
      <ellipse cx="0" cy="-70" rx="58" ry="16" fill="{color}" stroke="{DEEP}" stroke-opacity="0.15" stroke-width="3"/>
      <ellipse cx="0" cy="-70" rx="40" ry="9" fill="{DEEP}" opacity="0.18"/>
      <rect x="-58" y="-14" width="116" height="46" fill="{DEEP}" opacity="0.85"/>
      <path d="M -40 5 C -20 -6 20 -6 40 5" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.8"/>
      <circle cx="0" cy="9" r="10" fill="#FFFFFF" opacity="0.9"/>
    </g>'''

def icon_chili_squid(color="#FFFFFF"):
    return f'''
    <g>
      <path d="M -30 -70 C -10 -85 25 -80 35 -55 C 60 -5 45 55 0 78 C -45 55 -60 -5 -35 -55 C -33 -60 -32 -65 -30 -70 Z" fill="{color}"/>
      <path d="M -15 -70 C -25 -85 -15 -100 5 -102" stroke="{SEAWEED}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <g transform="translate(58,40)" fill="{color}" opacity="0.92">
        <ellipse cx="0" cy="0" rx="24" ry="34" transform="rotate(15)"/>
        <path d="M -6 28 L -16 55 M 4 30 L 4 60 M 14 26 L 24 52" stroke="{color}" stroke-width="6" stroke-linecap="round"/>
      </g>
    </g>'''

def icon_jar(color="#FFFFFF", cap=None):
    cap = cap or DEEP
    return f'''
    <g>
      <rect x="-30" y="-95" width="60" height="24" rx="6" fill="{cap}"/>
      <path d="M -55 -68 Q -60 -68 -60 -50 L -60 70 Q -60 95 -35 95 L 35 95 Q 60 95 60 70 L 60 -50 Q 60 -68 55 -68 Z" fill="{color}"/>
      <path d="M -55 -68 Q -60 -68 -60 -50 L -60 -20 L 60 -20 L 60 -50 Q 60 -68 55 -68 Z" fill="{DEEP}" opacity="0.15"/>
    </g>'''

def icon_leaf(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M 0 90 C -70 60 -85 -30 -20 -90 C 45 -60 70 30 0 90 Z"/>
      <path d="M 0 82 C 0 30 0 -30 0 -78" stroke="{SEAWEED}" stroke-width="5" fill="none" opacity="0.5"/>
    </g>
    <g fill="{color}" transform="translate(45,20) rotate(20)">
      <path d="M 0 55 C -42 36 -51 -18 -12 -55 C 27 -36 42 18 0 55 Z" opacity="0.85"/>
    </g>'''

def icon_jelly(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <rect x="-70" y="-60" width="60" height="120" rx="10" transform="rotate(-8)"/>
      <rect x="10" y="-65" width="60" height="130" rx="10" transform="rotate(6)"/>
      <rect x="-30" y="-40" width="60" height="115" rx="10" opacity="0.95"/>
    </g>'''

def icon_droplet_salt(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M -55 -10 C -55 -55 -10 -95 -10 -95 C -10 -95 35 -55 35 -10 C 35 25 5 50 -10 50 C -25 50 -55 25 -55 -10 Z" transform="translate(-25,-10) scale(0.9)"/>
      <g transform="translate(45,35)">
        <circle r="4" cy="-10"/>
        <circle r="4" cx="14" cy="4"/>
        <circle r="4" cx="-12" cy="10"/>
        <circle r="4" cy="20"/>
        <circle r="4" cx="20" cy="-6"/>
      </g>
    </g>'''

def icon_sweet_block(color="#FFFFFF"):
    return f'''
    <g>
      <rect x="-75" y="-45" width="150" height="90" rx="16" fill="{color}"/>
      <path d="M -75 -45 L -55 -65 L 95 -65 L 75 -45 Z" fill="{color}" opacity="0.75"/>
      <path d="M 75 -45 L 95 -65 L 95 25 L 75 45 Z" fill="{DEEP}" opacity="0.2"/>
      <line x1="-50" y1="-45" x2="-50" y2="45" stroke="{DEEP}" stroke-opacity="0.12" stroke-width="4"/>
      <line x1="-15" y1="-45" x2="-15" y2="45" stroke="{DEEP}" stroke-opacity="0.12" stroke-width="4"/>
      <line x1="20" y1="-45" x2="20" y2="45" stroke="{DEEP}" stroke-opacity="0.12" stroke-width="4"/>
    </g>'''

def icon_nori(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <rect x="-70" y="-90" width="140" height="180" rx="6"/>
      <rect x="-70" y="-90" width="140" height="180" rx="6" fill="none" stroke="{DEEP}" stroke-opacity="0.12" stroke-width="6"/>
      <g stroke="{DEEP}" stroke-opacity="0.15" stroke-width="3">
        <line x1="-70" y1="-30" x2="70" y2="-30"/>
        <line x1="-70" y1="30" x2="70" y2="30"/>
        <line x1="-20" y1="-90" x2="-20" y2="90"/>
        <line x1="20" y1="-90" x2="20" y2="90"/>
      </g>
    </g>'''

def icon_shell(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M 0 -80 C 55 -60 90 -5 90 60 L -90 60 C -90 -5 -55 -60 0 -80 Z"/>
      <g stroke="{DEEP}" stroke-opacity="0.18" stroke-width="5" fill="none">
        <path d="M 0 -75 L -10 58"/>
        <path d="M 0 -75 L 10 58"/>
        <path d="M 0 -75 L -45 50"/>
        <path d="M 0 -75 L 45 50"/>
      </g>
    </g>'''

def icon_boat(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M -100 30 L 100 30 L 75 75 L -75 75 Z"/>
      <rect x="-6" y="-90" width="12" height="105"/>
      <path d="M 6 -80 L 85 20 L 6 20 Z" opacity="0.9"/>
      <path d="M -6 -60 L -60 20 L -6 20 Z" opacity="0.7"/>
    </g>
    <path d="M -110 85 Q -60 65 0 85 T 110 85" stroke="{color}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.6"/>'''

def icon_coral(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <path d="M -20 90 L -20 10 C -60 10 -70 -40 -40 -60 C -30 -30 -20 -20 -10 -30 C -15 -60 5 -85 30 -85 C 20 -55 25 -35 40 -40 C 60 -55 85 -35 80 -5 C 50 -10 40 5 55 20 C 30 25 20 45 25 90 Z"/>
      <circle cx="-45" cy="-40" r="6" opacity="0.7"/>
      <circle cx="35" cy="-70" r="6" opacity="0.7"/>
      <circle cx="65" cy="-8" r="6" opacity="0.7"/>
    </g>'''

def icon_iot_wave(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <circle cx="0" cy="-20" r="34"/>
      <circle cx="0" cy="-20" r="34" fill="none" stroke="{color}" stroke-width="6" opacity="0.5" transform="scale(1.7)"/>
      <circle cx="0" cy="-20" r="34" fill="none" stroke="{color}" stroke-width="6" opacity="0.3" transform="scale(2.4)"/>
    </g>
    <path d="M -100 90 Q -60 60 -20 90 T 60 90 T 140 90" stroke="{color}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.55" transform="translate(-20,0)"/>'''

def icon_recipe(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <circle cx="0" cy="10" r="85"/>
      <circle cx="0" cy="10" r="85" fill="none" stroke="{DEEP}" stroke-opacity="0.12" stroke-width="10"/>
    </g>
    <g stroke="{DEEP}" stroke-width="7" stroke-linecap="round" opacity="0.55">
      <line x1="-45" y1="-25" x2="45" y2="-25"/>
      <line x1="-45" y1="0" x2="45" y2="0"/>
      <line x1="-45" y1="25" x2="20" y2="25"/>
    </g>'''

def icon_award(color="#FFFFFF"):
    return f'''
    <g fill="{color}">
      <circle cx="0" cy="-15" r="58"/>
      <path d="M -35 35 L -55 100 L 0 75 L 55 100 L 35 35 Z"/>
      <circle cx="0" cy="-15" r="58" fill="none" stroke="{DEEP}" stroke-opacity="0.15" stroke-width="8"/>
    </g>
    <path d="M -20 -15 L -5 0 L 25 -30" stroke="{DEEP}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>'''

CATEGORY_ICONS = {
    "ikan-asin":       (icon_fish,        DEEP, WAVE,   "Ikan Asin"),
    "kerupuk":         (icon_sweet_block, AMBER, "#E8A855", "Kerupuk"),
    "terasi":          (icon_jar,         CLAY, "#8C4A16", "Terasi"),
    "abon":            (icon_fish,        CORAL, "#E8663A", "Abon Ikan"),
    "petis":           (icon_jar,         PLUM, "#5C4348", "Petis"),
    "olahan-laut":     (icon_shell,       SEAWEED, WAVE, "Olahan Laut"),
    "abon-ikan":       (icon_fish,        CORAL, "#E8663A", "Abon Ikan"),
    "sarden":          (icon_can,         WAVE, DEEP,   "Sarden Kaleng"),
    "sambal-cumi":     (icon_chili_squid, "#D9432E", CORAL, "Sambal Cumi"),
    "garam-herbal":    (icon_leaf,        SEAWEED, "#3FA66B", "Garam Herbal"),
    "agar-agar":       (icon_jelly,       WAVE, "#6FA8D6", "Agar-Agar"),
    "sea-salt-scrub":  (icon_droplet_salt, "#8E7CC3", WAVE, "Sea Salt Scrub"),
    "dodol":           (icon_sweet_block, CLAY, AMBER,  "Dodol Rumput Laut"),
    "nori":            (icon_nori,        "#1F4B33", SEAWEED, "Nori"),
}

BLOG_ICONS = {
    "terumbu-karang":  (icon_coral,   DEEP, WAVE),
    "pak-hasan":       (icon_boat,    CORAL, "#E8663A"),
    "manfaat-rumput":  (icon_leaf,    SEAWEED, "#3FA66B"),
    "iot-rumput-laut": (icon_iot_wave, WAVE, DEEP),
    "resep-sarden":    (icon_recipe,  AMBER, "#E8A855"),
    "penghargaan":     (icon_award,   DEEP, SEAWEED),
}

def save(path, svg):
    with open(path, "w") as f:
        f.write(svg)
    print("wrote", path)

# 1) category badges (also reused as product main+gallery images)
for slug, (icon_fn, c1, c2, label) in CATEGORY_ICONS.items():
    svg = wrap(f"g-{slug}", c1, c2, icon_fn(), label)
    save(f"{OUT}/categories/{slug}.svg", svg)

# 2) product gallery variants (same icon, alt background order) for products-data.ts (8 products)
GALLERY_SLUGS = ["abon-ikan","sarden","sambal-cumi","garam-herbal","agar-agar","sea-salt-scrub","dodol","nori"]
for slug in GALLERY_SLUGS:
    icon_fn, c1, c2, label = CATEGORY_ICONS[slug]
    for i, (a, b) in enumerate([(c1, c2), (c2, c1), (c1, c2)]):
        svg = wrap(f"p-{slug}-{i}", a, b, icon_fn(), None)
        save(f"{OUT}/products/{slug}-{i+1}.svg", svg)

# same for data.ts products (12 items, categories: ikan-asin, kerupuk, terasi, abon, petis)
DATA_TS_SLUGS = ["ikan-asin","kerupuk","terasi","abon","petis"]
for slug in DATA_TS_SLUGS:
    icon_fn, c1, c2, label = CATEGORY_ICONS[slug]
    for i, (a, b) in enumerate([(c1, c2), (c2, c1), (c1, c2)]):
        svg = wrap(f"d-{slug}-{i}", a, b, icon_fn(), None)
        save(f"{OUT}/products/data-{slug}-{i+1}.svg", svg)

# 3) blog cover images (landscape 600x400 canvas but keep viewBox 400x400 square-safe -> use 600x400)
def wrap_wide(gid, c1, c2, icon_svg):
    return f'''<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="{gid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="100%" stop-color="{c2}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#{gid})"/>
  <circle cx="520" cy="70" r="120" fill="#FFFFFF" opacity="0.06"/>
  <circle cx="60" cy="340" r="140" fill="#FFFFFF" opacity="0.06"/>
  <g transform="translate(300,200)">{icon_svg}</g>
</svg>'''

for slug, (icon_fn, c1, c2) in BLOG_ICONS.items():
    svg = wrap_wide(f"b-{slug}", c1, c2, icon_fn())
    save(f"{OUT}/blog/{slug}.svg", svg)

# 4) hero illustrations for homepage
hero_svg = wrap_wide("hero-main", DEEP, WAVE, icon_fish() )
save(f"{OUT}/hero/hero-produk-laut.svg", hero_svg.replace('viewBox="0 0 600 400"', 'viewBox="0 0 500 600"').replace('width="600" height="400"', 'width="500" height="600"'))

mission_svg = wrap_wide("hero-mission", SEAWEED, "#3FA66B", icon_leaf())
save(f"{OUT}/hero/hero-misi.svg", mission_svg)

# 5) avatars: initials-based circular avatars
def avatar_svg(initials, c1, c2):
    return f'''<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="a-{initials}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="100%" stop-color="{c2}"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="100" fill="url(#a-{initials})"/>
  <text x="100" y="118" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="700" fill="#FFFFFF">{initials}</text>
</svg>'''

PEOPLE = {
    "budi-santoso": ("BS", DEEP, WAVE),
    "siti-nurhaliza": ("SN", CORAL, "#E8663A"),
    "ahmad-fauzi": ("AF", SEAWEED, "#3FA66B"),
    "maya-sari": ("MS", "#8E7CC3", WAVE),
    "sari-lestari": ("SL", DEEP, SEAWEED),
    "generic-author": ("IL", WAVE, DEEP),
}
for slug, (initials, c1, c2) in PEOPLE.items():
    save(f"{OUT}/avatars/{slug}.svg", avatar_svg(initials, c1, c2))

print("DONE")
