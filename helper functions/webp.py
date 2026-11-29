from PIL import Image, ImageChops, ImageEnhance, ImageOps

img = Image.open("\public\hands.svg").convert("RGBA")
img.thumbnail((1400, 1400), Image.Resampling.LANCZOS)

w, h = img.size
alpha = img.getchannel("A")

gray = ImageOps.grayscale(img.convert("RGB"))
gray = ImageEnhance.Contrast(gray).enhance(1.25)
gray = ImageEnhance.Brightness(gray).enhance(0.75)

fade = max(1, int(w * 0.08))
grad = Image.new("L", (w, 1), 255)
for x in range(fade):
    v = int(255 * (x / fade))
    grad.putpixel((x, 0), v)
    grad.putpixel((w - 1 - x, 0), v)

alpha = ImageChops.multiply(alpha, grad.resize((w, h)))
out = Image.merge("RGBA", (gray, gray, gray, alpha))
out.save("\public/hands.webp", "WEBP", quality=82, method=6)