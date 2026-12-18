"""背景の質感（BACKGROUND_TEXTURE 用）のタイル画像を生成する。種固定で毎回同じ画像になる。

テーマ「顔料と石と土」: FFT の 1/f ノイズ（周期境界なので継ぎ目が出ない）で石のむらを作り、
砂粒の斑点を散らして、オーカー寄りの暖色に着色する。表示は config.js の opacity 0.05 で
薄く敷かれる前提なので、原画像は明るめ・コントラスト控えめにしている。

usage: python3 tools/gen_bg_texture.py [出力先]   既定は repo ルートの bg_texture.jpg
"""
import sys

import numpy as np
from PIL import Image

S = 512
out = sys.argv[1] if len(sys.argv) > 1 else 'bg_texture.jpg'
rng = np.random.default_rng(514)


def fnoise(beta, seed):
    r = np.random.default_rng(seed)
    w = r.standard_normal((S, S))
    F = np.fft.rfft2(w)
    fy = np.fft.fftfreq(S)[:, None]
    fx = np.fft.rfftfreq(S)[None, :]
    f = np.sqrt(fx ** 2 + fy ** 2)
    f[0, 0] = 1.0
    F *= f ** (-beta)
    F[0, 0] = 0
    n = np.fft.irfft2(F, s=(S, S))
    return (n - n.min()) / (n.max() - n.min())


base = 0.62 * fnoise(1.4, 1) + 0.38 * fnoise(2.3, 2)
spk = np.zeros((S, S))
ys = rng.integers(0, S, 5200)
xs = rng.integers(0, S, 5200)
for y, x, v in zip(ys, xs, rng.normal(0, 1, 5200)):
    spk[y, x] += v
spk = np.clip(spk, -1.6, 1.6) / 1.6
lum = 18 + base * 232 + spk * 26
# opacity 0.05 で敷くと原画像のコントラストは 1/20 になるため、知覚できる下限まで引き伸ばす
# （初版は std 19.5 で実機スクリーンショットでは不可視だった。2026-12-18 の再調整）
lum = np.clip(128 + (lum - 128) * 1.5, 0, 255)
tint = fnoise(2.2, 3)
R = lum * (1.00 + 0.06 * tint)
G = lum * (0.93 + 0.03 * tint)
B = lum * (0.80 - 0.02 * tint)
img = np.clip(np.dstack([R, G, B]), 0, 255).astype(np.uint8)
Image.fromarray(img, 'RGB').save(out, quality=88)
print(f'wrote {out}: {S}x{S}, lum mean {lum.mean():.1f} std {lum.std():.1f}')
