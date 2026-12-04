# Icona del gioco: un'auto sportiva gialla vista dall'alto su una strada, con lo sfondo arancio-rosa (sito e app Android)
from PIL import Image, ImageDraw

def _car(L):
    W = int(L * .5); m = int(L * .08)
    im = Image.new('RGBA', (L + 2 * m, W + 2 * m), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = m, m, m + L, m + W
    d.rounded_rectangle([x0 + L * .03, y0 + W * .08, x1 + L * .03, y1 + W * .08], radius=W * .34, fill=(20, 8, 16, 110))
    d.rounded_rectangle([x0, y0, x1, y1], radius=W * .34, fill=(255, 205, 52, 255), outline=(120, 70, 0, 255), width=max(1, L // 60))
    d.rounded_rectangle([x0 + L * .05, y0 + W * .12, x1 - L * .05, y0 + W * .3], radius=W * .1, fill=(255, 228, 120, 255))
    cx = x0 + L / 2
    d.polygon([(cx + L * .02, y0 + W * .12), (cx + L * .2, y0 + W * .2), (cx + L * .2, y1 - W * .2), (cx + L * .02, y1 - W * .12)], fill=(28, 38, 52, 255))
    d.rounded_rectangle([cx - L * .2, y0 + W * .12, cx + L * .02, y1 - W * .12], radius=W * .08, fill=(255, 220, 92, 255))
    d.polygon([(cx - L * .3, y0 + W * .18), (cx - L * .2, y0 + W * .12), (cx - L * .2, y1 - W * .12), (cx - L * .3, y1 - W * .18)], fill=(28, 38, 52, 255))
    for yy in (y0 + W * .4, y1 - W * .4 - W * .09):
        d.rectangle([cx + L * .22, yy, x1 - L * .04, yy + W * .09], fill=(25, 20, 25, 255))
        d.rectangle([x0 + L * .03, yy, cx - L * .32, yy + W * .09], fill=(25, 20, 25, 255))
    d.rectangle([x0 - 1, y0 + W * .05, x0 + L * .05, y1 - W * .05], fill=(25, 20, 25, 255))
    for yy in (y0 + W * .12, y1 - W * .26):
        d.rounded_rectangle([x1 - L * .05, yy, x1 - L * .005, yy + W * .14], radius=3, fill=(255, 250, 220, 255))
        d.rectangle([x0 + L * .005, yy, x0 + L * .04, yy + W * .14], fill=(220, 40, 45, 255))
    return im

def icon(S, scale, bg=True):
    K = 4; N = S * K
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if bg:
        for y in range(N):
            t = y / N
            c = tuple(int(a + (b - a) * t) for a, b in zip((255, 176, 64), (226, 48, 110)))
            d.line([(0, y), (N, y)], fill=c + (255,))
    # strada inclinata
    rd = Image.new('RGBA', (N * 2, N * 2), (0, 0, 0, 0)); g = ImageDraw.Draw(rd)
    rw = N * scale * .62; cx = cy = N
    g.rectangle([0, cy - rw / 2, N * 2, cy + rw / 2], fill=(40, 34, 48, 255) if bg else (0, 0, 0, 0))
    if bg:
        g.rectangle([0, cy - rw / 2, N * 2, cy - rw / 2 + rw * .06], fill=(255, 226, 190, 255))
        g.rectangle([0, cy + rw / 2 - rw * .06, N * 2, cy + rw / 2], fill=(255, 226, 190, 255))
        dash = rw * .42
        x = 0
        while x < N * 2:
            g.rectangle([x, cy - rw * .025, x + dash, cy + rw * .025], fill=(240, 235, 220, 255)); x += dash * 2
    rd = rd.rotate(28, resample=Image.BICUBIC)
    im.alpha_composite(rd.crop((N // 2, N // 2, N // 2 + N, N // 2 + N)))
    car = _car(int(N * scale * .95)).rotate(28, resample=Image.BICUBIC, expand=True)
    im.alpha_composite(car, ((N - car.width) // 2, (N - car.height) // 2))
    return im.resize((S, S), Image.LANCZOS)


def rounded(im, r):
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, im.size[0] - 1, im.size[1] - 1], radius=r, fill=255)
    im = im.convert('RGBA'); im.putalpha(m); return im

if __name__ == '__main__':
    icon(512, .62).save('/tmp/icon_test.png'); icon(512, .42, bg=False).save('/tmp/icon_fg.png')
