---
title: Troubles with setting up gsplat
description: Troubleshooting gsplat in Colab and investigating ROCm workarounds in WSL.
date: 2026-10-05
---

After getting COLMAP working, I’ve tried to implement gsplat in Colab, here is what I have learned:

1. You cannot do gaussian splatting with just the gsplat pip library, you must use the repository.
2. gsplat MUST have access to a CUDA-enabled GPU to function. You can’t just run it slowly on CPU. It needs ROCm or CUDA.
3. Pulling and building the repo on COLAB takes AGES (30+ minutes) and is therefore not sustainable for development. Pulling the precompiled binaries is very quick, but has been causing all sorts of other problems with missing dependencies. 

I’m thinking that the next step is as follows: 

1. Setup a docker container in WSL. 
2. This way, you can do everything by the book and try to get ROCm working on Ubuntu in WSL.
3. Once ROCm is working in a container, I imagine the rest should follow. You can keep your COLMAP in Colab for now, and just try to get gsplat working in the container as a start. It’s just one command so it shouldn’t be too wicked once all the setup is done. 

CHECK THIS OUT TOO

<https://rocm.docs.amd.com/projects/gsplat/en/latest/install/gsplat-install.html?utm_source=chatgpt.com>

## NEXT:

run this:

```bash
sudo amdgpu-install -y --usecase=wsl,rocm --no-dkms
```

then try 

```bash
ls -l /opt/rocm/lib/librocdxg.so*
```

then:

```bash
rocminfo
```

![ROCm troubleshooting screenshot from the October 5 journal entry](/media/progress/2026-10-05-gsplat-setup/rocm-diagnostics.png)

## After doing more research, here’s some useful resources:

My GPU is not supported by ROCm, but there is a workaround specifically for WSL.

[https://github.com/joshEng1/librocdxg-gfx1032fix](https://github.com/joshEng1/librocdxg-gfx1032fix)

```bash
HSA_ENABLE_DXG_DETECTION=1
HSA_OVERRIDE_GFX_VERSION=10.3.0
HSA_ENABLE_SDMA=0
HSA_ENABLE_PEER_SDMA=0
LIBROCDXG_ALLOC_USER_QUEUE_FROM_UMD=1
```

What these Environment Variables mean:

1. `HSA_ENABLE_DXG_DETECTION=1` Tells ROCm to look for the GPU through WSL DXG
2. `HSA_OVERRIDE_GFX_VERSION=10.3.0` Makes the 6700S run as `gfx1030`
3. `HSA_ENABLE_SDMA=0` Disables the SDMA copy engine path that was hanging during tensor copies
4. `HSA_ENABLE_PEER_SDMA=0` Disables the related peer SDMA path too
5. `LIBROCDXG_ALLOC_USER_QUEUE_FROM_UMD=1` Enables the queue allocation path that worked on this machine

![WSL GPU workaround screenshot from the October 5 journal entry](/media/progress/2026-10-05-gsplat-setup/wsl-gpu-workaround.png)

Testing guide: [How to run and test](https://github.com/joshEng1/librocdxg-gfx1032fix/blob/develop/README.md#how-to-run-and-test)
