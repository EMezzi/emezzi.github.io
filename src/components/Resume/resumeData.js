// Content of the CV page. It has the same text as Assets/EM_CV.pdf, so change
// both together. Only the summer school and the sentences about the interests
// are not in the PDF.
export const summary = {
  title: "Neurosymbolic AI, Uncertainty Quantification & Trustworthy AI",
  text: "AI Researcher and PhD candidate at Vrije Universiteit Amsterdam (VU) and TNO (Netherlands Organisation for Applied Scientific Research), specializing in neurosymbolic AI, uncertainty quantification, and trustworthy AI. Combines foundation models with symbolic reasoning to build reliable and auditable AI systems.",
};

export const experience = [
  {
    title: "AI Researcher",
    place: "TNO (Netherlands Organisation for Applied Scientific Research)",
    dates: "Sep 2023 – Aug 2027",
    note: "Full-time joint appointment with VU",
    points: [
      {
        label: "Reasoning Systems",
        text: "Design self-refining neurosymbolic systems that connect learning-based models with symbolic rules and iteratively refine the selection of data modalities to improve answers, making multimodal question answering traceable, interpretable, and auditable. EDMA gains +22.7 Exact Match and +14.0 F1 over the strongest prompting baseline (NeurIPS 2026).",
      },
      {
        label: "Retrieval Systems",
        text: "Design information retrieval systems pairing LLMs with explicit symbolic logic for text-to-image retrieval. RUNE gains +24 points in mean precision over the strongest baseline, RemoteCLIP, substantially reducing false positives (ACM TSAS 2026/SIGSPATIAL 2026).",
      },
      {
        label: "Stakeholders",
        text: "Partner with Dutch public-sector stakeholders to translate operational needs into auditable AI systems.",
      },
    ],
  },
  {
    title: "Lead AI Researcher & Co-founder",
    place: "Ethikon AI",
    dates: "Sep 2024 – Oct 2025",
    points: [
      {
        label: "Interdisciplinary Research Leadership",
        text: "Led an 8-person team of AI researchers and legal specialists, turning European and international IP/AI regulations into enforceable technical guardrails and policy checks.",
      },
      {
        label: "Enterprise & Public-Sector Advisory",
        text: "Designed evaluation frameworks for government stakeholders, bridging model explainability with operational risk management in production LLM workflows.",
      },
    ],
  },
];

export const education = [
  {
    title: "PhD Candidate in Neurosymbolic AI",
    place: "Vrije Universiteit Amsterdam",
    dates: "Sep 2023 – Aug 2027",
    points: [
      {
        label: "Uncertainty Quantification",
        text: "Formalize error and uncertainty propagation across AI pipelines (Risk Analysis 2025).",
      },
      {
        label: "LLM Evaluation",
        text: "Develop new evaluation frameworks to benchmark LLM failure modes on complex operational data (ARES 2025).",
      },
    ],
  },
  {
    title: "MSc in Data Science",
    place: "University of Amsterdam",
    dates: "Sep 2022 – Aug 2023",
    note: "GPA: 8.15/10 - With Honors",
    points: [
      {
        label: "Thesis Project",
        text: "Developed an NLP pipeline combining BERTopic and rule-based methods to turn textual police case files into structured ontologies (published in Crime Science 2025).",
      },
    ],
  },
  {
    title: "BSc in Computer Science",
    place: "University of Salerno",
    dates: "Aug 2018 – Sep 2021",
    note: "GPA: 29.45/30 - With Honors",
    points: [
      {
        label: "Thesis Project",
        text: "Implemented recurrent neural networks to identify the spoken language from lip movements.",
      },
    ],
  },
];

// `id` is the paper in Publications/publications.js, which has its title,
// authors and link.
export const papers = [
  {
    id: "mezzi2026edma",
    venue: "NeurIPS 2026 (Main Track)",
    text: "Multimodal QA system that iteratively refines the selection of data modalities through entropy minimization, ensuring traceability and interpretability of generated answers. EDMA gains 22.7 points in Exact Match, 14.0 in F1, and 8.5 in LLM-Judge over the strongest prompting baseline.",
  },
  {
    id: "mezzi2026rune",
    venue: "ACM TSAS 2026 (presented at SIGSPATIAL 2026)",
    text: "RUNE, an AI system combining LLM-generated symbolic representations with explicit reasoning to perform text-to-image retrieval, improving robustness and auditability. Compared to the strongest baseline, RemoteCLIP, it gains 24 points in mean precision, indicating a strong reduction in retrieved false positives.",
  },
  {
    id: "mezzi2025risks",
    venue: "Risk Analysis 2025",
    text: "Formalized and quantified the risk of uncertainty and error propagation in chained AI models, offering recommendations for AI evaluation policy.",
  },
  {
    id: "mezzi2025unreliable",
    venue: "ARES 2025",
    text: "Framework for evaluating LLM reliability and identifying systematic failure modes in threat intelligence workflows.",
  },
  {
    id: "mezzi2025value",
    venue: "Crime Science 2025",
    text: "A methodology to turn textual police case files into ontologies of criminal networks, supporting link prediction, value network inference, and simulation of law enforcement interventions.",
  },
];

export const skills = [
  {
    title: "AI Systems Design",
    text: "Neurosymbolic AI, Multimodal Reasoning, Self-Evolving Systems, Text-to-Image Retrieval.",
  },
  {
    title: "LLMs and GenAI",
    text: "Iterative Refinement, Chain-of-Thought, Planning-Based Prompting, Fine-Tuning, RAG.",
  },
  {
    title: "LLM Evaluation and Reliability",
    text: "Failure-Mode Analysis, Uncertainty Quantification, Determinism Quantification, Model Robustness, Model Calibration.",
  },
  {
    title: "Symbolic AI & Knowledge Representation",
    text: "Entity Resolution, Rule-Based Systems, Ontology Construction.",
  },
  {
    title: "ML & Statistical Modeling",
    text: "Statistical Inference, Causal Machine Learning, NLP.",
  },
  {
    title: "Tools",
    text: "Python, R, SQL, OWL, Neo4j, PyTorch, Hugging Face (Transformers, PEFT/LoRA), vLLM, LangChain, Git, AWS Bedrock, Google Vertex AI.",
  },
];

export const lectures = [
  {
    date: "Oct 2026",
    title: "Lecturer, Cybersecurity + Academia Day",
    place: "Women4Cyber Netherlands and Security Delta (HSD)",
    text: "“How reliable are LLMs in Cyber Threat Intelligence?”",
  },
  {
    date: "Jan 2026",
    title: "Lecturer, VU Winter School: Generative AI in Academia",
    place: "Vrije Universiteit Amsterdam",
    text: "Taught LLM training & evaluation to cross-disciplinary faculty and students.",
  },
];

export const awards = [
  {
    date: "Dec 2025",
    title: "Student Merit Travel Award",
    place: "Society for Risk Analysis",
    text: "Awarded for research on LLM reliability in threat intelligence.",
  },
  {
    date: "Aug 2024",
    title: "International Cyber Security Summer School",
    place: "NATO NCI Agency, Europol and Leiden University",
    text: "Selected among 60 international participants.",
  },
];

export const interests = [
  {
    title: "Reading",
    text: "Read so that artificial intelligence can never replace you.",
  },
  {
    title: "Traveling",
    text: "Travel so that you understand who you are.",
  },
  {
    title: "Cooking (Italian)",
    text: "Cook so that you can taste life.",
  },
];
