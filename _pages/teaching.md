---
layout: page
permalink: /teaching/
title: Teaching
description: Courses taught by the MALL Lab at the University of A Coruña and the open R tools we build for them.
nav: true
nav_order: 6
---

<p class="sw-section-label">Courses</p>
<div class="sw-grid">

  <div class="sw-card">
    <div class="sw-head">
      <div class="sw-title"><i class="ti ti-school" aria-hidden="true"></i>Omics Data Management and Modelling</div>
      <span class="sw-chip">XDOM</span>
    </div>
    <p class="sw-desc">Management, analysis and modelling of omics data with R and Bioconductor, in the BSc in Data Science and Engineering.</p>
    <div class="sw-footer">
      <span class="sw-footer-left">Universidade da Coruña</span>
    </div>
  </div>

  <div class="sw-card">
    <div class="sw-head">
      <div class="sw-title"><i class="ti ti-school" aria-hidden="true"></i>Advanced Statistical Methods in Bioinformatics</div>
      <span class="sw-chip">MEAB</span>
    </div>
    <p class="sw-desc">Advanced statistical methods for the analysis of bioinformatics data, with practicals in R, in the MSc in Bioinformatics for Health Sciences.</p>
    <div class="sw-footer">
      <span class="sw-footer-left">Universidade da Coruña</span>
    </div>
  </div>

</div>

<p class="sw-section-label">Teaching software</p>
<div class="sw-grid">

  <div class="sw-card">
    <div class="sw-head">
      <div class="sw-title"><i class="ti ti-package" aria-hidden="true"></i>mallomics</div>
      <span class="sw-chip lang-r">R</span>
    </div>
    <p class="sw-desc">Sets up the R environment for XDOM and MEAB. It installs and checks the packages of each practical at the course versions (R 4.6.2 and Bioconductor 3.24), provides a shared R Markdown template for reproducible reports and downloads the practical datasets after verifying their SHA-256 checksums.</p>
    <div class="sw-footer">
      <span class="sw-footer-left">MIT licence</span>
      <div class="sw-footer-right">
        <a class="sw-link" href="https://github.com/MALL-Lab/mallomics" target="_blank" rel="noopener">GitHub <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
        <a class="sw-link" href="https://mall-lab.r-universe.dev/mallomics" target="_blank" rel="noopener">Docs <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </div>

  <div class="sw-card">
    <div class="sw-head">
      <div class="sw-title"><i class="ti ti-world" aria-hidden="true"></i>MALL Lab r-universe</div>
      <span class="sw-chip lang-r">R</span>
    </div>
    <p class="sw-desc">The group's R packages, with binaries for Windows, macOS and Linux built automatically from GitHub. New packages are added through the registry file <code>packages.json</code>.</p>
    <div class="sw-footer">
      <span class="sw-footer-left">r-universe</span>
      <div class="sw-footer-right">
        <a class="sw-link" href="https://mall-lab.r-universe.dev" target="_blank" rel="noopener">Universe <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
        <a class="sw-link" href="https://github.com/MALL-Lab/mall-lab.r-universe.dev" target="_blank" rel="noopener">Registry <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </div>

</div>

<p class="sw-section-label">Installing mallomics</p>

```r
install.packages("mallomics",
                 repos = c("https://mall-lab.r-universe.dev", "https://cloud.r-project.org"))
```

mallomics contains no analysis functions. The analysis is what students learn and what is assessed, so the package only prepares the environment, the report template and the data. It is developed by Carlos Fernandez-Lozano (maintainer) and Diego Fernández-Edreira.
