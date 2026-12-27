---
layout: default
title: AMD × GPU MODE E2E Model Speedrun
permalink: /projects/amd-speedrun/
section: Projects
description: My run through the AMD GPU kernel optimization hackathon, from three MI355X kernels to the finals and the awards ceremony in Shanghai.
---
<article class="inner bio speedrun" markdown="1">
# AMD × GPU MODE

I reached the top of the qualifying leaderboard in the [E2E Model Speedrun](https://luma.com/cqq4mojz), a GPU kernel optimization hackathon. In May 2026 I went to Shanghai as one of ten finalists.

<img src="/assets/work/speedrun.webp" width="1280" height="700" alt="An isometric illustration of a processor on a circuit board">

## Three kernels on one GPU

A kernel is a program that runs on a GPU. When a language model generates a single token, it runs many kernels. Even shaving a few microseconds off one of them can add up.

[AMD and GPU MODE](https://www.amd.com/en/developer/resources/technical-articles/2026/new-gpumode-virtual-hackathon--e2e-model-speedrun.html) picked three operations for the qualifiers. We all ran our code on the same kind of GPU, an AMD Instinct MI355X.

* **Matrix multiplication (MXFP4 GEMM)** multiplies matrices using a four-bit format with shared scale factors.
* **Attention (MLA decode)** lets the model use information from earlier tokens when it generates the next one.
* **Mixture of experts (MXFP4 MoE)** routes each token through a subset of the model’s expert networks.

When I [posted my qualifying results](https://x.com/josusanmartin/status/2041645211411951958) in April, I had the fastest submissions on two of the three kernels.

## From microseconds to tokens

The finals changed the question. How fast could we serve an entire model? I worked on both DeepSeek R1 and Kimi K2.5. A faster kernel only helped if it saved time on the requests the model actually had to serve.

For DeepSeek, I submitted changes to [ROCm’s ATOM inference engine](https://github.com/ROCm/ATOM/pull/779) and [the AITER kernel library](https://github.com/ROCm/aiter/pull/3175). One change handled what happens when the engine starts predicting several tokens at once and then has to pause a request.

AMD recognized the ten finalists at [AI Developer Day in Shanghai](https://x.com/josusanmartin/status/2056945620557218200). Five months later, I got to work on the other side of a GPU competition, helping design the [Muse Spark Open Kernel Challenge](https://www.paradigm.xyz/writing/muse-spark-open-kernel-challenge) with Paradigm, Meta, and Andromeda.
</article>
