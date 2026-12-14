"""Render the original, silent banner loop. Requires NumPy and FFmpeg."""

import argparse
import subprocess
from pathlib import Path

import numpy as np


def render_frame(x, y, phase):
    """Build layers from periodic curves so the last frame wraps to the first."""
    center = 0.37 + 0.23 * np.sin(2.7 * x + phase) + 0.12 * np.cos(5.6 * x - phase)
    lower = 0.75 + 0.17 * np.cos(3.9 * x - phase) + 0.11 * np.sin(6.2 * x + phase)
    distance = y - center
    lower_distance = y - lower
    haze = np.exp(-((x - (0.21 + 0.21 * np.cos(phase))) / 0.57) ** 2 - ((y - 0.19) / 0.9) ** 2)
    ribbon = 0.72 * np.exp(-(distance / 0.25) ** 2) + 0.25 * np.exp(-((distance - 0.06) / 0.047) ** 2)
    reflection = 0.7 * np.exp(-(lower_distance / 0.29) ** 2)
    reflection += 0.18 * np.exp(-((lower_distance + 0.08) / 0.037) ** 2)
    grain = 0.42 * np.cos(2.2 * np.arange(x.shape[1])) * np.cos(1.5 * np.arange(y.shape[0]))[:, None]
    vignette = 6 * (x - 0.5) ** 2 + 5 * (y - 0.5) ** 2
    red = 16 + 17 * haze + 45 * ribbon + 13 * reflection
    green = 18 + 30 * haze + 21 * ribbon + 32 * reflection
    blue = 34 + 41 * haze + 46 * ribbon + 46 * reflection
    return np.clip(np.stack([red, green, blue], axis=-1) + (grain - vignette)[..., None], 0, 255).astype(np.uint8)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ffmpeg", default="ffmpeg", help="FFmpeg executable")
    parser.add_argument("--output", type=Path, default=Path("public/media/portfolio-hero-loop.mp4"))
    args = parser.parse_args()

    width, height, fps, seconds = 960, 540, 24, 12
    x = np.linspace(0, 1, width, dtype=np.float32)[None, :]
    y = np.linspace(0, 1, height, dtype=np.float32)[:, None]
    args.output.parent.mkdir(parents=True, exist_ok=True)
    command = [
        args.ffmpeg, "-hide_banner", "-loglevel", "error", "-n", "-f", "rawvideo",
        "-pix_fmt", "rgb24", "-s", f"{width}x{height}", "-framerate", str(fps),
        "-i", "-", "-an", "-c:v", "libx264", "-crf", "24", "-preset", "fast",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(args.output),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        try:
            for frame in range(seconds * fps):
                phase = 2 * np.pi * frame / (seconds * fps)
                encoder.stdin.write(render_frame(x, y, phase).tobytes())
        finally:
            encoder.stdin.close()
        if encoder.wait():
            raise SystemExit("FFmpeg could not encode the banner loop.")


if __name__ == "__main__":
    main()
