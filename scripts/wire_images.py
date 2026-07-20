#!/usr/bin/env python3
import re

DATA_TS_SLUGS = {"ikan-asin","kerupuk","terasi","abon","petis","olahan-laut"}
PDATA_SLUGS = {"abon-ikan","sarden","sambal-cumi","garam-herbal","agar-agar","sea-salt-scrub","dodol","nori"}

def process(path, product_gallery_prefix, gallery_count):
    with open(path) as f:
        lines = f.readlines()

    current_slug = None
    gallery_idx = 0
    out = []
    id_re = re.compile(r'^\s*id:\s*"([a-z0-9-]+)"')
    cat_re = re.compile(r'^\s*category:\s*"([a-z0-9-]+)"')
    image_re = re.compile(r'(image:\s*")\/placeholder\.svg[^"]*(")')
    images_arr_line_re = re.compile(r'(\s*")\/placeholder\.svg[^"]*(",?)\s*$')
    in_images_array = False

    for line in lines:
        m_id = id_re.match(line)
        if m_id and m_id.group(1) in (DATA_TS_SLUGS | PDATA_SLUGS):
            current_slug = m_id.group(1)
        m_cat = cat_re.match(line)
        if m_cat and m_cat.group(1) in (DATA_TS_SLUGS | PDATA_SLUGS):
            current_slug = m_cat.group(1)

        if "images: [" in line:
            in_images_array = True
            gallery_idx = 0
            out.append(line)
            continue
        if in_images_array and "]" in line:
            in_images_array = False
            out.append(line)
            continue

        if in_images_array and current_slug and "placeholder.svg" in line:
            gallery_idx += 1
            n = ((gallery_idx - 1) % gallery_count) + 1
            new_path = f"/images/{product_gallery_prefix}/{'data-' if product_gallery_prefix=='products' and current_slug in DATA_TS_SLUGS else ''}{current_slug}-{n}.svg"
            line = images_arr_line_re.sub(rf'\g<1>{new_path}\g<2>', line)
            out.append(line)
            continue

        if not in_images_array and current_slug and image_re.search(line):
            new_path = f"/images/categories/{current_slug}.svg"
            line = image_re.sub(rf'\g<1>{new_path}\g<2>', line)
            out.append(line)
            continue

        out.append(line)

    with open(path, "w") as f:
        f.writelines(out)
    print("wired", path)

process("lib/products-data.ts", "products", 3)
process("lib/data.ts", "products", 4)
