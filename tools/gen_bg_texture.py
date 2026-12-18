"""背景の質感（BACKGROUND_TEXTURE 用）のタイル画像を生成する。種固定で毎回同じ画像になる。

テーマ「顔料と石と土」: FFT ノイズ（周期境界なので継ぎ目が出ない）を標準偏差指定で重ねる。
雲状の大きな斑は石に見えない（2026-12-18 ゆうや指摘）ため、広いうねりは std 9 と弱く抑え、
細かい砂粒の粒子（std 30）を主役にする。表示は config.js の opacity（現在 0.15）で重なる前提。

usage: python3 tools/gen_bg_texture.py [出力先]   既定は repo ルートの bg_texture.jpg
"""
import sys

import numpy as np
from PIL import Image

S = 512
out = sys.argv[1] if len(sys.argv) > 1 else 'bg_texture.jpg'
rng = np.random.default_rng(514)


def ffield(beta, seed):
    """FFT の 1/f^beta ノイズを、平均0・標準偏差1に正規化して返す（周期的＝継ぎ目なし）。"""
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
    return (n - n.mean()) / n.std()


broad = ffield(1.3, 1) * 9      # 広いうねり（雲に見えないよう弱く）
grain = ffield(0.55, 7) * 30    # 細かい砂粒（主役）
medium = ffield(1.1, 8) * 16    # 中間の粒子
spk = np.zeros((S, S))
ys = rng.integers(0, S, 9000)
xs = rng.integers(0, S, 9000)
for y, x, v in zip(ys, xs, rng.normal(0, 1, 9000)):
    spk[y, x] += v
spk = np.clip(spk / (np.abs(spk).max() or 1), -1, 1) * 12
lum = np.clip(122 + broad + grain + medium + spk, 0, 255)
t = ffield(2.2, 3)
tint = t / (np.abs(t).max() or 1)
R = lum * (1.00 + 0.05 * tint)
G = lum * (0.94 + 0.03 * tint)
B = lum * (0.82 - 0.02 * tint)
img = np.clip(np.dstack([R, G, B]), 0, 255).astype(np.uint8)
Image.fromarray(img, 'RGB').save(out, quality=88)
print(f'wrote {out}: {S}x{S}, lum mean {lum.mean():.1f} std {lum.std():.1f}')
