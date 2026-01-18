# SPACE-CONVOLVER: Impulse Response (IR) Convolution Engine

An advanced spatial audio processor built with the **Web Audio API**. This engine utilizes mathematical convolution to superimpose the acoustic characteristics of a physical space onto any arbitrary dry audio signal.

## 🛠 DSP Architecture

- **Time-Domain Convolution:** Leverages the `ConvolverNode` to perform real-time multiplication of the input signal and an Impulse Response (IR) in the frequency domain via FFT (Fast Fourier Transform).
- **Parallel Signal Routing:** Implements a "Dry/Wet" parallel bus architecture, allowing for precise blending of the source material with the reverberant signal without losing transient clarity.
- **Linear Crossfade Logic:** Real-time gain-stage management to maintain consistent output amplitude during spatial modulation.
- **Asset Decoding Pipeline:** High-performance binary-to-PCM decoding for both source material and multi-channel impulse response files.

## 🚀 Key Features

- **Zero-Latency Convolution:** Highly optimized processing of high-resolution `.wav` IR files.
- **Dynamic IR Swapping:** Ability to "change rooms" in real-time by re-buffering the convolution kernel.
- **Master Mix Control:** Accurate cross-fading between the original signal and the processed spatial environment.

## 🧠 Concepts Explored

- Digital Signal Processing (DSP) Convolution
- Impulse Responses (IR) & Acoustic Fingerprinting
- FFT (Fast Fourier Transform) Processing
- Parallel Signal Chains vs. Serial Chains

![preview img](/SPACE-CONVOLVER-Pro-IR-Engine.png)
