// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Publications in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Our current and past funding sources",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-software",
          title: "Software",
          description: "Code and tools released by the MALL Lab, with links to each repository and the associated publication.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/software/";
          },
        },{id: "nav-theses-amp-awards",
          title: "Theses &amp; Awards",
          description: "PhD theses supervised by the group, plus awards, prizes and competitive fellowships received by its members.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/awards/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses taught by the MALL Lab at the University of A Coruña and the open R tools we build for them.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-team",
          title: "Team",
          description: "Meet the people behind our research",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "news-new-webpage-under-construction",
          title: 'New webpage under construction!!',
          description: "",
          section: "News",},{id: "news-adding-info-about-us-publications-projects-and-teams",
          title: 'Adding info about us, publications, projects and teams!',
          description: "",
          section: "News",},{id: "news-the-deposit-of-diego-fernández-edreira-s-thesis-has-been-made",
          title: 'The deposit of Diego Fernández-Edreira’s thesis has been made.',
          description: "",
          section: "News",},{id: "news-new-collab-publication-available-determination-of-the-presence-of-pharmacological-residues-in-human-feces-by-liquid-chromatography-tandem-mass-spectrometry",
          title: 'New collab publication available! Determination of the presence of pharmacological residues in human...',
          description: "",
          section: "News",},{id: "news-new-collab-publication-available-exploiting-the-synergy-between-computational-and-experimental-biophysics-for-efficient-cancer-drug-development",
          title: 'New collab publication available! Exploiting the synergy between computational and experimental biophysics for...',
          description: "",
          section: "News",},{id: "news-new-collab-publication-available-interpretable-inflammation-landscape-of-circulating-immune-cells",
          title: 'New collab publication available! Interpretable inflammation landscape of circulating immune cells',
          description: "",
          section: "News",},{id: "news-award-fundación-barrié-real-academia-galega-de-ciencias-2025-for-the-work-cx43-enhances-response-to-braf-mek-inhibitors-by-reducing-dna-repair-capacity",
          title: 'Award Fundación Barrié – Real Academia Galega de Ciencias 2025. For the work...',
          description: "",
          section: "News",},{id: "news-thesis-defense-announcement-diego-fernández-edreira-will-defend-his-phd-thesis-computational-analysis-of-the-human-microbiome-as-a-source-of-clinical-biomarkers-on-march-27-at-12-00-am",
          title: 'Thesis Defense Announcement: Diego Fernández Edreira will defend his PhD thesis, “Computational Analysis...',
          description: "",
          section: "News",},{id: "news-new-collab-publication-available-comparative-evaluation-of-deep-learning-architectures-for-bioclast-classification-in-atomic-force-microscopy-images",
          title: 'New collab publication available! Comparative evaluation of deep learning architectures for bioclast classification...',
          description: "",
          section: "News",},{id: "news-diego-fernández-edreira-successfully-defended-his-phd-thesis-computational-analysis-of-the-human-microbiome-as-a-source-of-clinical-biomarkers-earning-the-highest-grade-sobresaliente-cum-laude-congratulations-dr-fernández-edreira",
          title: 'Diego Fernández-Edreira successfully defended his PhD thesis “Computational Analysis of the Human Microbiome...',
          description: "",
          section: "News",},{id: "news-raúl-mouzo-quiza-has-won-the-first-prize-at-the-xi-premios-tfg-aplicado-del-gei-for-his-work-plataforma-integrada-para-la-simulación-de-docking-molecular-y-el-análisis-de-firmas-genéticas-en-entornos-hpc-y-cloud-congratulations",
          title: 'Raúl Mouzo Quiza has won the First Prize at the XI Premios TFG...',
          description: "",
          section: "News",},{id: "news-new-conference-contribution-at-rexpo26-repo4eu-annual-conference-repo-sudoe-advances-on-the-transnational-network-for-drug-repurposing-in-the-sudoe-space",
          title: 'New conference contribution at RExPO26 (REPO4EU Annual Conference): RePo-SUDOE – Advances on the...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-biorxiv-transcription-factor-activities-as-a-shared-representation-for-drug-repurposing-hypotheses-in-breast-cancer",
          title: 'New preprint on bioRxiv: Transcription factor activities as a shared representation for drug...',
          description: "",
          section: "News",},{id: "news-paula-guijarro-sánchez-successfully-defended-her-phd-thesis-desarrollo-de-metodologías-bioinformáticas-para-el-análisis-genómico-de-la-resistencia-a-antibióticos-en-acinetobacter-spp-y-klebsiella-pneumoniae-estudios-nacionales-e-implicaciones-para-la-vigilancia-activa-en-entornos-hospitalarios-earning-the-highest-grade-sobresaliente-cum-laude-congratulations-dr-guijarro-sánchez-udc-thesis-record",
          title: 'Paula Guijarro Sánchez successfully defended her PhD thesis “Desarrollo de metodologías bioinformáticas para...',
          description: "",
          section: "News",},{id: "news-new-collaboration-preprint-on-biorxiv-with-the-cellcom-group-dual-role-of-cx43-in-enhancing-cdk4-6-inhibitor-response-and-promoting-the-elimination-of-therapy-induced-senescent-tumor-cells",
          title: 'New collaboration preprint on bioRxiv with the CellCOM group: Dual Role of Cx43...',
          description: "",
          section: "News",},{id: "news-new-collaboration-paper-with-jose-liñares-blanco-at-dermatology-and-therapy-circulating-microrna-signatures-in-severe-alopecia-areata-diagnostic-discrimination-pathway-analysis-and-therapeutic-implications-with-the-dermatology-research-group-led-by-juan-ruano",
          title: 'New collaboration paper with Jose Liñares-Blanco at Dermatology and Therapy: Circulating MicroRNA Signatures...',
          description: "",
          section: "News",},{id: "news-carlos-fernandez-lozano-co-authors-the-editorial-molecular-modeling-in-drug-repurposing-at-frontiers-in-molecular-biosciences-with-hugo-a-l-filipe-rebeca-garcia-fandiño-and-ángel-piñeiro-summarizing-the-recent-research-topic-on-drug-repurposing",
          title: 'Carlos Fernandez-Lozano co-authors the editorial Molecular modeling in drug repurposing at Frontiers in...',
          description: "",
          section: "News",},{id: "news-new-collaboration-preprint-on-biorxiv-with-the-cellcom-group-connexin43-drives-mitochondrial-biogenesis-and-organelle-stress-in-braf-mutant-melanoma-cells",
          title: 'New collaboration preprint on bioRxiv with the CellCOM group: Connexin43 drives mitochondrial biogenesis...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-medrxiv-a-19-gene-transcriptomic-signature-associated-with-immune-infiltration-and-overall-survival-in-triple-negative-breast-cancer-open-source-code-at-mall-lab-tnbc19-paper-archived-on-zenodo",
          title: 'New preprint on medRxiv: A 19-gene transcriptomic signature associated with immune infiltration and...',
          description: "",
          section: "News",},{id: "news-new-preprint-on-research-square-neither-network-inference-nor-perturbation-transfer-predicts-the-specific-effect-of-a-transcription-factor-knockout-code-and-results-at-mall-lab-grn-limits-paper-archived-on-zenodo",
          title: 'New preprint on Research Square: Neither network inference nor perturbation transfer predicts the...',
          description: "",
          section: "News",},{id: "news-we-released-mallomics-an-r-package-that-prepares-the-r-environment-the-report-template-and-the-practical-data-for-our-omics-courses-xdom-and-meab-at-the-university-of-a-coruña-it-is-distributed-through-the-new-mall-lab-r-universe-which-builds-binaries-for-windows-macos-and-linux-more-on-our-teaching-page",
          title: 'We released mallomics, an R package that prepares the R environment, the report...',
          description: "",
          section: "News",},{id: "projects-precision",
          title: 'PRECISION',
          description: "Explainable graph convolutional networks for innovation in precision oncology and drug resistance in cancer",
          section: "Projects",handler: () => {
              window.location.href = "/projects/PRECISION_project/";
            },},{id: "projects-repo-sudoe",
          title: 'RePo-SUDOE',
          description: "Drug Repurposing for Effective and Accelerated Drug Development in the SUDOE Space",
          section: "Projects",handler: () => {
              window.location.href = "/projects/REPOSUDOE_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%61%6C%6C.%6C%61%62.%64%65%76@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MALL-Lab", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
