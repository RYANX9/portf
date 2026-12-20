export type Link = { href: string; text: string };

export type Fact = {
  label: string;
  body?: string;
  links?: Link[];
};

export type Project = {
  slug: string;
  title: string;
  categoryKey: string;
  /** Short status shown on the project tile and in the index. */
  status: string;
  /** One-sentence description, used as the case-study lede and in the "Next project" block. */
  desc: string;
  facts: Fact[];
  body: string[];
};

export const projects: Project[] = [
  {
    slug: "hemavision",
    title: "HemaVision",
    categoryKey: "medical-imaging",
    status:
      "Portfolio-reported figures. Research prototype, not a validated diagnostic device.",
    desc: "Detection, segmentation and classification of blood cells in smear images, for hematology review.",
    facts: [
      {
        label: "Status",
        body: "Portfolio-reported figures: 97% multi-class accuracy, and analysis time from about 45 minutes to about 3. Research prototype.",
      },
      {
        label: "From the CV",
        body: "Agreement within ±3% of expert manual counts across 150 samples. Not independently checked, and the validation protocol is not described.",
      },
      {
        label: "Role",
        body: "Computer Vision Engineer, Hemolab Diagnostics, August 2023 to June 2024 (CV).",
      },
      {
        label: "Recording",
        links: [
          {
            href: "https://www.youtube.com/watch?v=fX77vZlHkng",
            text: "BBC News Arabic segment",
          },
        ],
      },
    ],
    body: [
      "HemaVision is a computer vision pipeline for blood smear analysis. Manual cell counting and morphological classification are slow, and the result depends on the reader, particularly when cells overlap. The pipeline uses YOLOv8 for cell detection, a U-Net for separating overlapping cells, and a classifier that labels red and white cell subtypes.",
      "The classifier also flags morphology that the project associates with leukemia, malaria and anemia. The system is framed as a hematology workflow rather than a single model, so detection, instance segmentation and classification feed one structured output for review in medical image analysis.",
      "On my own test data the pipeline reached 97% multi-class accuracy, and analysis time fell from about 45 minutes to about 3. A clinical hematologist reviewed the output. The dataset size, class balance, split protocol and per-class metrics are not described on this page, and the work is a research prototype rather than a validated diagnostic device.",
      "Relevant topics include blood smear analysis, hematology, cell detection, instance segmentation, microscopy, computer vision and deep learning for diagnostic support. Built with YOLOv8, U-Net, OpenCV and PyTorch.",
    ],
  },
  {
    slug: "airm-brain-tumor-mri-classification",
    title: "AIRM",
    categoryKey: "medical-imaging",
    status: "Portfolio-reported figures. Not clinically validated.",
    desc: "Four-class brain tumor classification from MRI, with DICOM input and a desktop interface.",
    facts: [
      {
        label: "Status",
        body: "Portfolio-reported figures: 99% accuracy on evaluation data. Not clinically validated, not ready for deployment.",
      },
      {
        label: "From the CV",
        body: "Four categories: glioma, meningioma, pituitary and healthy. SimpleITK and PyTorch, augmentation by rotation, elastic deformation and contrast adjustment, and interface inference under 200 ms. Not independently checked.",
      },
      {
        label: "Role",
        body: "AI Research Engineer, AIRM Medical Technologies, January to December 2024 (CV).",
      },
      {
        label: "Recording",
        links: [{ href: "https://youtu.be/2OeqBKF3X_A", text: "Demo video" }],
      },
    ],
    body: [
      "AIRM classifies brain MRI scans into four classes using EfficientNet-B7. It reads DICOM files directly through PyDICOM, so its input is the format scanners produce. A PyQt5 desktop interface lets a user open a study, run inference and see the prediction beside the image.",
      "The workflow runs from DICOM input through preprocessing and classification to a desktop view of the result, so the classifier is one stage in a usable software workflow. The system reported 99% accuracy on my evaluation data. A radiologist reviewed the interface and workflow, which is not a clinical trial.",
      "Per-class sensitivity and specificity, dataset provenance, external validation and calibration are not reported, so AIRM is not clinically validated and not ready for deployment. Built with EfficientNet-B7, PyDICOM and PyQt5.",
    ],
  },
  {
    slug: "my-daily-health",
    title: "My Daily Health",
    categoryKey: "medical-imaging",
    status:
      "Reported accuracy range across five disease areas. Not a single platform accuracy.",
    desc: "A multi-disease diagnostic platform with deep learning models, developed for my M.Sc. thesis.",
    facts: [
      {
        label: "Status",
        body: "Reported accuracy range, 90% to 99%, across five disease areas. Not one platform accuracy.",
      },
      {
        label: "From the CV",
        body: "Brain tumors 99.1%, Alzheimer’s 95.7%, respiratory 93.4%, skin cancer 94.8% and gastrointestinal 90.3%. An ensemble of ResNet50, DenseNet-121 and EfficientNet-B3 over more than 15,000 annotated images. Not independently checked.",
      },
      {
        label: "Role",
        body: "Practical component of my M.Sc. thesis, University Mohamed Boudiaf of M’sila, 2023 (CV).",
      },
      {
        label: "Recording",
        links: [{ href: "https://youtu.be/kh7WBjNPpEM", text: "Demo video" }],
      },
    ],
    body: [
      "My Daily Health is the practical component of my M.Sc. thesis. It brings disease-specific image classification models into one diagnostic platform, rather than leaving them as isolated notebooks, and returns predictions through a shared interface in under 200 milliseconds.",
      "I compared 12 architectures, including ResNet variants and EfficientNet, using transfer learning and stratified cross-validation, with TensorFlow models served through Flask. Reported accuracy ranges from 90% to 99% across disease areas. That range spans different diseases and datasets, so it is not one benchmark score.",
      "Clinical utility and prospective validation are not established. The work was presented at ICSTEM 2023 in Istanbul. Built with TensorFlow and Flask.",
    ],
  },
  {
    slug: "medical-treatment-drl",
    title: "Medical Treatment DRL",
    categoryKey: "health-data",
    status: "Simulation metrics only. Not clinically validated.",
    desc: "Reinforcement learning for ICU treatment timing, evaluated in a simulator built from MIMIC-III records.",
    facts: [
      {
        label: "Status",
        body: "Simulation metrics only. A2C reached a mean reward of 244.44 and about 99.5% appropriateness in simulation.",
      },
      {
        label: "From the CV",
        body: "A 3,000-word clinical safety analysis covering reward hacking, policy filtering and A2C’s on-policy learning. Not linked here, and not independently checked.",
      },
      {
        label: "Code",
        links: [
          {
            href: "https://github.com/RYANX9/medical-treatment-drl/",
            text: "Code on GitHub",
          },
        ],
      },
    ],
    body: [
      "This project asks whether reinforcement learning policies can time treatment decisions along a simulated intensive care trajectory. A custom Gym environment models how laboratory values evolve, built from 120 patient episodes derived from MIMIC-III. The 26-dimensional state covers laboratory values, normalized values, temporal trends and time.",
      "The agent chooses among no treatment and three treatment categories, covering glucose, electrolytes and broader care. I trained PPO, A2C and DQN with a reward that penalizes abnormal laboratory values and treatment costs, and rewards improvement.",
      "A rule-based safety filter raised PPO and DQN appropriateness by about 38 percentage points, between 32 and 44 depending on the agent. These are simulation metrics. Treatment effects are simulated and not clinically validated, the action space does not model dosage, and there is no long-term patient tracking. This is not a clinical tool.",
    ],
  },
  {
    slug: "healthcare-cost-prediction",
    title: "Healthcare Cost Prediction",
    categoryKey: "health-data",
    status:
      "Public dataset. Small and simplified, with no external validation.",
    desc: "A one-dimensional convolutional model for individual medical insurance charges, explained with SHAP.",
    facts: [
      {
        label: "Status",
        body: "Public Kaggle dataset. R² 0.88 on this dataset. Small and simplified, with no external validation.",
      },
      {
        label: "From the CV",
        body: "R² of 0.8793, and 12% better than regression baselines. Not independently checked.",
      },
      {
        label: "Code",
        links: [
          {
            href: "https://github.com/RYANX9/healthcare-cost-prediction",
            text: "Code on GitHub",
          },
          {
            href: "https://www.kaggle.com/code/ahmedmessaad/healthcare-cost-prediction-using-neural-networks",
            text: "Kaggle notebook",
          },
        ],
      },
    ],
    body: [
      "This project predicts individual medical insurance charges from age, sex, BMI, number of children, smoking status and region, using the public Kaggle Medical Cost Personal Dataset. The model is a Conv1D network with 64 filters, a flatten layer and dense layers with dropout, trained with Adam and a mean squared error loss.",
      "On this dataset the model reaches R² of 0.88, with RMSE of about 4,355 and MAE of about 2,620, in dollars as the source data states. SHAP attributes each prediction to its inputs. It describes what the model learned from this data, not causal effects.",
      "The dataset is small and simplified, and the results show no external validation or generalization to other populations, insurers or time periods. Built with Python, TensorFlow, Keras, Pandas, scikit-learn and SHAP.",
    ],
  },
  {
    slug: "deep-rl-crypto-trading",
    title: "Deep RL for Crypto Trading",
    categoryKey: "finance",
    status: "One asset, one period. Not a trading strategy.",
    desc: "PPO and A2C against simple trading baselines on hourly bitcoin data.",
    facts: [
      {
        label: "Status",
        body: "One asset, one historical period. Backtest, not live trading.",
      },
      {
        label: "Results",
        body: "In the repository’s performance table: SMA crossover 26.33% (Sharpe 0.231), A2C 22.69% (Sharpe 0.185), PPO 16.94% (Sharpe 0.140).",
      },
      {
        label: "Code",
        links: [
          {
            href: "https://github.com/RYANX9/deep-rl-trading",
            text: "Code on GitHub",
          },
        ],
      },
    ],
    body: [
      "This experiment tests whether deep reinforcement learning agents can outperform conventional strategies on hourly BTC-USD prices from 2018 to 2024. PPO and A2C observe ten market indicators and price-trend features, choose between buying, selling and holding, and are rewarded by portfolio return after transaction costs.",
      "The agents were compared with buy-and-hold, an SMA crossover, RSI mean reversion and a random policy. Buy-and-hold, RSI and random figures are not in the repository’s table, so they are not shown. PPO showed learning instability across random seeds, and a neural policy is harder to interpret than a moving-average rule.",
      "This is one asset over one period, with a 0.05% transaction cost. It does not show that reinforcement learning cannot trade. It shows that these agents did not beat these baselines in this setup. Results average 30 evaluation episodes, and the configuration is public so the result can be checked.",
    ],
  },
  {
    slug: "specmob",
    title: "Specmob",
    categoryKey: "products-and-tools",
    status: "In production, per the project description.",
    desc: "A phone discovery and comparison platform in production, built with Next.js, FastAPI and PostgreSQL.",
    facts: [
      {
        label: "Status",
        body: "In production, per the project description. Affiliate links possible. Prices can lag.",
      },
      {
        label: "Method",
        body: "Benchmarks are third-party chipset results, not hands-on tests. Category rankings are estimates from listed specifications.",
      },
      {
        label: "Site",
        links: [{ href: "https://www.specmob.com", text: "specmob.com" }],
      },
    ],
    body: [
      "Specmob helps people choose a phone. Users search with typo-tolerant matching, compare up to four devices side by side, describe a budget and priorities to get ranked recommendations, or estimate trade-in value.",
      "Each phone receives a Smart Score averaging six 1-to-10 dimensions: camera, performance, battery, display, build and value, judged within market tiers. Comparisons name a winner per category and leave ties unhighlighted. AI-generated verdicts summarize the specifications and do not replace them.",
      "Specmob is not a retailer, and some purchase links may be affiliate links. Prices can lag. Built with Next.js, FastAPI and PostgreSQL, with trigram search so misspelled model names still resolve.",
    ],
  },
  {
    slug: "specmob-phone-ops",
    title: "Specmob Phone Operations",
    categoryKey: "products-and-tools",
    status:
      "Private repository. Described from its README, not tested independently.",
    desc: "The private data-operations toolkit behind the Specmob catalogue, pricing and image pipeline.",
    facts: [
      {
        label: "Status",
        body: "Private repository. The description comes from its README and workflow documentation, and has not been tested independently as a standalone system.",
      },
    ],
    body: [
      "Phone operations is the companion toolkit that maintains the Specmob catalogue. Its documented workflows add phones, scrape and normalize public specification data, apply AI-assisted scoring with Gemini, update retailer offers and prices, and import gallery images.",
      "Images are migrated to Supabase Storage. Variants and retailer offers are managed through direct PostgreSQL editing. Every change is written to an audit log, and the public API cache is refreshed afterwards.",
      "The toolkit is supporting infrastructure, not a user-facing product, and the repository is private.",
    ],
  },
  {
    slug: "rentlimit",
    title: "RentLimit",
    categoryKey: "products-and-tools",
    status: "Provisional. Source code described; live site not verified.",
    desc: "A public-data platform for housing information, built on Census ingestion, HUD data and automated summaries.",
    facts: [
      {
        label: "Status",
        body: "Provisional. Source code and pipelines are described. A live deployment is not verified.",
      },
      {
        label: "Code",
        links: [
          {
            href: "https://github.com/RYANX9/rentlimit",
            text: "Repository on GitHub",
          },
        ],
      },
    ],
    body: [
      "RentLimit is a Next.js application backed by a separate data pipeline, organized as a multi-package monorepo. It presents public housing information, including HUD data pages and historical comparisons, built from Census data ingested through a dedicated loader.",
      "A Gemini-based summary pipeline generates written explanations from the structured data, so each page describes its figures in plain language.",
      "I could not open the live site during research, so this page describes the source code and pipelines, not a verified production deployment.",
    ],
  },
  {
    slug: "deploy",
    title: "Deploy",
    categoryKey: "products-and-tools",
    status: "Repository. Production URL not confirmed.",
    desc: "A developer resource on deploying Next.js applications to production on Vercel: 26 guides and 14 long-form articles.",
    facts: [
      {
        label: "Status",
        body: "Repository. The production URL is not confirmed.",
      },
      {
        label: "Code",
        links: [
          {
            href: "https://github.com/RYANX9/Deploy",
            text: "Repository on GitHub",
          },
        ],
      },
    ],
    body: [
      "Deploy is a developer education resource on taking Next.js applications to production on Vercel. It contains 26 guides and 14 long-form articles, organized into topic hubs, with search and a guided learning path from a first deployment to production concerns.",
      "The repository README does not confirm a production URL, so I have not verified a live deployment. The example domain in its environment variable documentation is illustrative only.",
    ],
  },
  {
    slug: "day-tracker",
    title: "Day Tracker",
    categoryKey: "products-and-tools",
    status: "Live site listed. Not tested for this write-up.",
    desc: "A productivity app for tasks, budgets, habit streaks and notes, built as a progressive web app.",
    facts: [
      {
        label: "Status",
        body: "A live site is listed in the repository. Not tested for this write-up.",
      },
      {
        label: "Links",
        links: [
          { href: "https://github.com/RYANX9/rystudio", text: "Repository" },
          { href: "https://rystudio.vercel.app", text: "Live site" },
        ],
      },
    ],
    body: [
      "Day Tracker brings tasks, budgets, habit streaks and notes into one application. It is built as a progressive web app with PostgreSQL storage and push reminders, so it can be installed on mobile and desktop and used as a daily planning tool.",
      "The aim is one place to decide what to do, track what to spend and see whether habits are holding.",
    ],
  },
  {
    slug: "git-backed-cms",
    title: "Git-backed CMS",
    categoryKey: "products-and-tools",
    status: "Client build for Zaid Saad.",
    desc: "A portfolio built for Zaid Saad, a Flutter and Firebase developer, where every content edit is a git commit.",
    facts: [
      {
        label: "Status",
        body: "Client build for Zaid Saad, a Flutter and Firebase developer. Not the owner’s product.",
      },
      {
        label: "Links",
        links: [
          { href: "https://zaid-saad.vercel.app", text: "Live site" },
          { href: "https://github.com/RYANX9/zaid-saad", text: "Repository" },
        ],
      },
    ],
    body: [
      "This is a client portfolio driven by a content model in the repository. Its admin interface records every edit as a git commit, so content changes carry full version history and can be reviewed, reverted and compared with ordinary developer tools.",
      "The project treats content as code, which keeps editorial changes auditable. It is a client build for Zaid Saad, not the owner’s product.",
    ],
  },
];

export const categories = [
  { key: "all", label: "All" },
  { key: "medical-imaging", label: "Medical imaging" },
  { key: "health-data", label: "Health data" },
  { key: "finance", label: "Finance" },
  { key: "products-and-tools", label: "Products and tools" },
].map((c) => ({
  ...c,
  count:
    c.key === "all"
      ? projects.length
      : projects.filter((p) => p.categoryKey === c.key).length,
}));

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The next project in index order, wrapping at the end. */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** Short card lines from the design: category label, then what the figures are. */
export const cardNote: Record<string, string> = {
  "hemavision": "Portfolio-reported figures. Research prototype.",
  "airm-brain-tumor-mri-classification": "Portfolio-reported figures. Not clinically validated.",
  "my-daily-health": "Reported accuracy range across five disease areas.",
  "medical-treatment-drl": "Simulation metrics only. Not clinically validated.",
  "healthcare-cost-prediction": "Public dataset, small and simplified, no external validation.",
  "deep-rl-crypto-trading": "One asset, one period. Not a trading strategy.",
  "specmob": "In production, per the project description.",
  "specmob-phone-ops": "Private repository. Not tested independently.",
  "rentlimit": "Provisional. Live site not verified.",
  "deploy": "Repository. Production URL not confirmed.",
  "day-tracker": "Live site listed. Not tested for this write-up.",
  "git-backed-cms": "Client build for Zaid Saad.",
};

export function categoryLabel(key: string): string {
  return categories.find((c) => c.key === key)?.label ?? "";
}
