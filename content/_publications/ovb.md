---
order: 30
title: "Open Vision Banana: An Open Framework for Unified Visual Perception through Generation in RGB Space"
authors: "Xu Lin, Ruilin Yao, Haoran Xu, Zixiang Wang, Ming Ma, Yu Zhao, **Pu Miao**, Chonghan Liu"
venue: arXiv
year: 2026
venue_en: arXiv preprint
venue_zh: arXiv 预印本
paper: https://arxiv.org/abs/2611.28489
code: https://github.com/isLinXu/open-vision-banana
project: https://islinxu.github.io/open-vision-banana/
bibtex: |-
  @misc{lin2026openvisionbanana,
    title = {{Open Vision Banana: An Open Framework for Unified Visual Perception through Generation in RGB Space}},
    author = {Lin, Xu and Yao, Ruilin and Xu, Haoran and Wang, Zixiang and Ma, Ming and Zhao, Yu and Miao, Pu and Liu, Chonghan},
    year = {2026},
    archivePrefix = {arXiv},
    eprint = {2611.28489},
    primaryClass = {cs.CV},
    url = {https://arxiv.org/abs/2611.28489}
  }
---

We use one image generator to predict depth and segment objects. By encoding each task’s output as an RGB image, we can study where a shared model transfers well across tasks and where it struggles, particularly with absolute depth.
{: .en}

我们把深度估计和多种分割任务的输出统一编码成 RGB 图像，用同一个图像生成模型完成预测，并分析模型为何能捕捉相对几何关系，却难以准确估计绝对深度。
{: .zh}
