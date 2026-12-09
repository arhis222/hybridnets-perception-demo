# HybridNets Perception Demo

**Interactive road-scene perception with PyTorch, OpenCV and a local web interface.**

An academic research review and hands-on demonstration of **multi-task learning for autonomous-driving perception**, developed by **Arhan UNAY and Adam TAWFIK** for the INFO5 technology review at Polytech Grenoble (November 2026).

The demo runs a public pretrained HybridNets checkpoint to visualise vehicle detections, drivable-area segmentation and lane markings. It lets users compare an original scene with darkened or blurred variants and inspect how the predictions change.

![Original road scene with HybridNets predictions](synthese/illustrations/VT2026_HybridNets_Original.jpg)

## What this project contributes

- A local Python inference server integrating the pretrained model with an interactive browser interface.
- Controlled brightness and Gaussian-blur experiments, with an adjustable detection-confidence threshold.
- Side-by-side and swipe comparisons, synchronised zoom and pan, layer toggles and detection-score inspection.
- Prediction-change indicators, recent experiment replay and JSON export of the applied settings and outputs.
- A guided presentation mode and saved results that remain viewable without running the model.
- A research synthesis and presentation covering the architecture, published results, multi-task trade-offs and deployment limitations.

**Model attribution:** the HybridNets architecture, pretrained weights and example images come from [datvuthanh/HybridNets](https://github.com/datvuthanh/HybridNets). This project builds the demonstration and analysis around that work; it does not introduce or train a new perception network.

## Run locally

### Interactive inference — macOS / Linux

Requirements: Git, Python 3 and an internet connection for the first dependency installation. The checkpoint is included in `demo/model/hybridnets.pth`.

```bash
git clone https://github.com/arhis222/hybridnets-perception-demo.git
cd hybridnets-perception-demo
bash Lancer_demo.command
```

Open **http://127.0.0.1:8765** if the browser does not open automatically. Keep the terminal running and stop the server with **Ctrl+C**.

The launcher creates `demo/.venv` and installs the pinned dependencies. On Linux it selects CPU-only PyTorch wheels. Inference uses **CPU, FP32 and batch size 1**; no remote inference service is required after setup. The documented reference environment is macOS ARM64 with Python 3.14; other environments may need dependency adjustments.

On macOS, you can also double-click `Lancer_demo.command`. Virtual environments are machine-specific and should not be copied between computers.

### Saved-results preview

Open [demo/index.html](demo/index.html) directly in a browser to explore the saved original, darkened and blurred results. Free parameter changes require the local inference server.

The demo interface, slides and research synthesis are in French. This README provides an English overview.

## How to explore

1. Select one of the three supplied road scenes.
2. Adjust brightness, blur and the confidence threshold, then apply the settings.
3. Compare detections and segmentation layers using the side-by-side or swipe view.
4. Inspect box scores and changes in predicted road/lane coverage.
5. Export the experiment as JSON or replay a recent configuration.

Press **P** for presentation mode, use **← / →** for the guided steps and **Escape** to exit.

## Repository guide

| Path | Contents |
| --- | --- |
| [demo/](demo/) | Web interface, local server, sample scenes and saved outputs |
| [demo/Technique.md](demo/Technique.md) | Inference pipeline, controls, interpretation and limitations |
| [demo/Provenance.json](demo/Provenance.json) | Model/data sources, checkpoint SHA-256 and experiment configuration |
| [demo/requirements.txt](demo/requirements.txt) | Pinned Python dependencies |
| [demo/model/HybridNets/](demo/model/HybridNets/) | Bundled upstream implementation and its licence |
| [presentation/HybridNets-VTS.pptx](presentation/HybridNets-VTS.pptx) | Presentation with speaker notes |
| [presentation/VT2026_HybridNets.pdf](presentation/VT2026_HybridNets.pdf) | PDF presentation |
| [synthese/Synthese.md](synthese/Synthese.md) | Research review with references |
| [synthese/Synthese.pdf](synthese/Synthese.pdf) | PDF research review |
| [synthese/Page_Wiki.html](synthese/Page_Wiki.html) | Illustrated HTML summary |
| [synthese/Page_AIR.mediawiki](synthese/Page_AIR.mediawiki) | Wiki AIR source |

## Stack

**Python · PyTorch · OpenCV · NumPy · HTML · CSS · JavaScript**

The backend uses Python's standard HTTP server. The frontend uses native JavaScript and canvas rendering. The network combines an EfficientNet-B3 backbone, BiFPN feature fusion and detection/segmentation outputs.

## Scope of the results

The demo is an exploratory sensitivity study on **three upstream example images**, using an unchanged public checkpoint. Detection counts, confidence scores, predicted coverage and the percentage of pixels changing class describe model outputs. They are **not ground-truth accuracy measurements**.

No mAP, mIoU or safety validation is computed by this demo. Numerical results discussed in the synthesis are attributed to published sources, not presented as a reproduced benchmark. Artificial darkening and blur illustrate selected perturbations; they do not establish robustness to real night driving or adverse weather.

## Authors and sources

**Arhan UNAY · Adam TAWFIK**  
Polytech Grenoble — INFO5 technology review, 2026

- Dat Vu, Bao Ngo and Hung Phan, [*HybridNets: End-to-End Perception Network*](https://arxiv.org/abs/2203.09035), 2022.
- [Official HybridNets repository](https://github.com/datvuthanh/HybridNets): model implementation, public checkpoint and sample scenes.
- [Project research synthesis](synthese/Synthese.md): additional references and discussion.

The bundled upstream code retains its [MIT licence](demo/model/HybridNets/LICENSE). Model weights and images retain their respective upstream terms; their provenance is recorded in [demo/Provenance.json](demo/Provenance.json).
