export interface Project {
  id: string;
  title: string;
  category: string;
  tech: string[];
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  githubUrl: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Achievement {
  title: string;
  issuer?: string;
  description?: string;
}

export interface Language {
  name: string;
  level: string;
  percentage: number; // For visual progress bar
}

export const personalInfo = {
  name: "Sai Vishwa Babu",
  title: "Data Science & AI Student | ML / AI Engineer Aspirant",
  subtitle: "Data Science and Artificial Intelligence Master's student at Saarland University, building AI-powered applications with LLMs, LangChain, RAG pipelines, and machine learning. Passionate about developing scalable AI solutions across computer vision, NLP, deep learning, and agentic AI.",
  email: "saivishwababu@gmail.com",
  github: "https://github.com/saivishwababu",
  linkedin: "https://linkedin.com/in/saivishwababu",
  location: "Saarbrücken, Germany",
  cvPath: "/Sai_Vishwa_Babu_CV.pdf",
  about: "Sai is a Data Science and AI Master’s student at Saarland University with a background in Artificial Intelligence and Data Science. He has experience building end-to-end AI solutions including OCR pipelines, local RAG systems, and computer vision models. His interests include computer vision, trustworthy AI, applied machine learning, LLM systems, and robust real-world AI applications."
};

export const lookingFor = [
  { title: "AI / ML Internship", icon: "Briefcase" },
  { title: "HiWi / Research Assistant", icon: "GraduationCap" },
  { title: "Computer Vision Projects Collaboration", icon: "Eye" },
  { title: "LLM / RAG Projects Collaboration", icon: "Layers" },
  { title: "Applied ML Engineering Roles", icon: "Cpu" }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Machine Learning & Deep Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Transformers", "NumPy", "Pandas", "Data Visualization"]
  },
  {
    category: "AI & LLM",
    skills: ["RAG", "LangChain", "ChromaDB", "Hugging Face", "Ollama"]
  },
  {
    category: "Backend & Databases",
    skills: ["FastAPI", "Django", "Flask", "PostgreSQL", "SQL", "REST APIs", "RDBMS"]
  },
  {
    category: "Programming",
    skills: ["Python", "Java", "C++", "C", "R"]
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker", "Git", "GitHub", "Linux"]
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Machine Learning Intern",
    company: "Crescent Infotech",
    location: "India",
    period: "Aug 2024 – Oct 2024",
    bullets: [
      "Managed end-to-end data preprocessing and built Python automation scripts for ML workflows.",
      "Applied supervised and unsupervised learning algorithms on real-world datasets.",
      "Performed model evaluation and hyperparameter tuning to improve performance and robustness."
    ]
  },
  {
    id: "exp-2",
    role: "Python Tutor",
    company: "Bannari Amman Institute of Technology",
    location: "India",
    period: "Mar 2024 – Apr 2024",
    bullets: [
      "Taught Python fundamentals including variables, data structures, control flow, functions, and OOP.",
      "Guided students in problem-solving and coding skills for ML and data science foundations."
    ]
  },
  {
    id: "exp-3",
    role: "Machine Learning Workshop Instructor",
    company: "Bannari Amman Institute of Technology",
    location: "India",
    period: "Oct 2023",
    bullets: [
      "Conducted a Core Machine Learning workshop for 400+ students.",
      "Delivered hands-on sessions on preprocessing, model training, evaluation, and Python-based ML tools."
    ]
  }
];

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Handwritten Text Recognition using Deep Learning",
    category: "Computer Vision",
    tech: ["TensorFlow", "Keras", "OpenCV", "OCR"],
    summary: "End-to-end OCR pipeline for scanned images and PDFs, including preprocessing, model training, beam search decoding, and evaluation.",
    problem: "Extracting handwritten text from scanned documents and PDFs is challenging due to variations in handwriting styles, stroke sizes, scanning quality, and skewing. Traditional OCR tools often fail on unstructured handwriting.",
    approach: "Designed an end-to-end deep learning pipeline. Applied OpenCV for image preprocessing (binarization, skew correction, line-segmentation). Trained a CRNN (Convolutional Recurrent Neural Network) architecture with Connectionist Temporal Classification (CTC) loss, and integrated Beam Search decoding to refine text transcriptions.",
    features: [
      "Advanced image preprocessing (skew correction, binarization, noise filtering)",
      "Hybrid CRNN model combining CNN for feature extraction and bidirectional LSTM for sequence modeling",
      "Beam Search decoding for sequence refinement",
      "Robust evaluation pipeline utilizing character error rate (CER) metrics",
      "Support for multi-page scanned PDF and image documents"
    ],
    githubUrl: "https://github.com/saivishwababu/OCR-for-Handwritten-Documents-with-Beam-Search-Decoding"
  },
  {
    id: "project-2",
    title: "RAG Module Handbook Assistant",
    category: "LLM/RAG",
    tech: ["Python", "ChromaDB", "Sentence-Transformers", "Ollama"],
    summary: "Fully local RAG system for Saarland University MSc module handbooks using PDF parsing, text chunking, embeddings, semantic search, and local LLM inference.",
    problem: "Navigating comprehensive academic module handbooks to understand credit distributions, prerequisites, and syllabus contents is tedious. Standard search tools miss semantic context, and cloud LLMs raise privacy and cost concerns.",
    approach: "Developed a completely localized Retrieval-Augmented Generation (RAG) assistant. Parsed handbooks using PyPDF, chunked text semantically, computed dense vector representations via sentence-transformers, stored them in ChromaDB, and generated precise, context-grounded answers offline using Ollama with a Llama 3 instance.",
    features: [
      "Robust PDF parser with table extraction capabilities",
      "Semantic text chunking and overlap tuning",
      "Local vector embeddings generated using sentence-transformers",
      "High-speed semantic retrieval and filtering in ChromaDB",
      "Offline CLI-based chatbot interface",
      "Privacy-preserving local inference powered by Ollama"
    ],
    githubUrl: "https://github.com/saivishwababu/RAG-Module-Handbook-Assistant"
  },
  {
    id: "project-3",
    title: "Plant Leaf Disease Detection using ResNet Transfer Learning",
    category: "Deep Learning",
    tech: ["PyTorch", "ResNet", "Transfer Learning"],
    summary: "Classification model using pretrained ResNet in PyTorch with transfer learning, data augmentation, and optimized training for plant disease detection.",
    problem: "Early detection of agricultural crop disease is critical to secure food yields, yet manual inspections are labor-intensive, slow, and prone to error. High accuracy is needed on small datasets with various lighting and angles.",
    approach: "Applied transfer learning using a pre-trained ResNet-50 network in PyTorch. Implemented rich data augmentation (rotation, flipping, color jitter) to prevent overfitting. Fine-tuned final layers using cross-entropy loss, Adam optimizer, and learning rate scheduling to maximize classification accuracy.",
    features: [
      "Transfer learning utilizing ResNet architecture pre-trained on ImageNet",
      "Dynamic data augmentation pipeline to handle realistic image variations",
      "Optimized training loop with learning rate schedules and early stopping",
      "Complete evaluation dashboard displaying confusion matrices and ROC curves",
      "Inference script for predicting diseases from raw, unlabelled leaf images"
    ],
    githubUrl: "https://github.com/saivishwababu/Plant-Leaf-Disease-Detection-using-ResNet-Transfer-Learning"
  },
  {
    id: "project-4",
    title: "Job Application Copilot",
    category: "LLM/RAG",
    tech: ["Python", "Streamlit", "Groq API", "LLM", "SQLite"],
    summary: "AI-powered job application assistant that analyzes job descriptions, compares them with a candidate resume, and generates tailored resume suggestions, cover letters, interview preparation, and saved application tracking.",
    problem: "Job seekers often spend significant time customizing resumes and cover letters for each role. Manually identifying relevant skills, matching job requirements, and preparing interview answers is repetitive and inefficient.",
    approach: "Built a Streamlit-based AI application using Groq API for LLM-powered analysis. The system extracts job requirements, compares them with resume content, generates tailored summaries and revised bullet points, creates structured cover letters, and stores each application in a tracker for later review.",
    features: [
      "Job description analysis with extracted skills, requirements, and keywords",
      "Resume-to-job matching with fit score and improvement suggestions",
      "Tailored resume summary and revised bullet point recommendations",
      "Structured cover letter generation for student and entry-level applications",
      "Interview preparation with technical, behavioral, and role-based questions",
      "Application tracker to save and revisit previous job applications"
    ],
    githubUrl: "https://github.com/saivishwababu/Job-Application-Copilot"
  },
  {
    id: "project-5",
    title: "Driver Drowsiness Detection using MediaPipe",
    category: "Computer Vision",
    tech: ["Python", "MediaPipe", "OpenCV", "Face Mesh"],
    summary: "Real-time driver monitoring system that detects prolonged eye closure using MediaPipe Face Mesh and Eye Aspect Ratio (EAR) to identify drowsiness and trigger safety alerts.",
    problem: "Driver fatigue is a major cause of road accidents. Manual monitoring is impractical, and traditional blink detection alone cannot reliably identify drowsiness. A real-time, non-invasive solution is needed to detect prolonged eye closure and alert drivers before accidents occur.",
    approach: "Developed a real-time computer vision application using MediaPipe Face Mesh to track facial landmarks and calculate the Eye Aspect Ratio (EAR). The system continuously monitors eye closure duration and distinguishes normal blinks from sustained eye closure to detect drowsiness. When the eyes remain closed beyond a predefined threshold, an alert is triggered.",
    features: [
      "Real-time face and eye landmark detection using MediaPipe Face Mesh",
      "Eye Aspect Ratio (EAR) calculation for accurate drowsiness detection",
      "Differentiates normal blinks from prolonged eye closure",
      "Automatic alert generation when drowsiness is detected",
      "Lightweight, training-free solution suitable for real-time webcam monitoring"
    ],
    githubUrl: "https://github.com/saivishwababu/Driver-Drowsiness-detection-using-Mediapipe"
  }
];

export const researchInterests: ResearchInterest[] = [
  {
    title: "Computer Vision",
    description: "Analyzing visual information with a focus on OCR, object detection, and scene understanding. Interested in model efficiency and robustness for real-world vision applications."
  },
  {
    title: "Trustworthy AI",
    description: "Developing machine learning systems that are reliable, secure, and ethnically aligned. Investigating bias, fairness, and safety guarantees in predictive modeling."
  },
  {
    title: "Adversarial Robustness",
    description: "Analyzing model vulnerabilities against adversarial inputs. Focused on training methods like adversarial training to ensure stability under perturbations."
  },
  {
    title: "Applied Machine Learning",
    description: "Deploying end-to-end ML workflows that solve real problems. Excited about pipeline automation, hyperparameter optimization, and scalable inference configurations."
  },
  {
    title: "LLM / RAG Systems",
    description: "Optimizing retrieval-augmented generation to ground LLMs in factual domain knowledge. Studying embedding alignment, vector space optimization, and local inference models."
  },
  {
    title: "Interpretable AI",
    description: "Unveiling black-box model decisions. Interested in techniques like SHAP, LIME, and attention visualization to build trust and audit AI predictions."
  }
];

export const educationList: Education[] = [
  {
    degree: "M.Sc. Data Science and Artificial Intelligence",
    institution: "Saarland University",
    location: "Saarbrücken, Germany",
    period: "2025 – 2027"
  },
  {
    degree: "B.Tech Artificial Intelligence and Data Science",
    institution: "Bannari Amman Institute of Technology",
    location: "India",
    period: "2021 – 2025"
  }
];

export const achievements: Achievement[] = [
  {
    title: "AgriTech Hackathon 2022 — Runner-up",
    description: "Developed a computer vision solution for early detection of crop anomalies under constrained field conditions."
  },
  {
    title: "Python for Data Science — NPTEL Certification",
    issuer: "NPTEL",
    description: "Elite Gold certified course covering scripting, NumPy, Pandas, and exploratory data analysis."
  },
  {
    title: "Data Structures & Algorithms using Java — NPTEL Certification",
    issuer: "NPTEL",
    description: "Elite Silver certified course covering search, sort, trees, graphs, and computational complexity."
  },
  {
    title: "Python for Data Science and Machine Learning Bootcamp — Udemy",
    issuer: "Udemy",
    description: "Practical course covering regression, classification, clustering, natural language processing, and deep learning."
  },
  {
    title: "SQL Certification",
    description: "Verified capability in designing relational schemas, writing complex joins, subqueries, and window functions."
  },
  {
    title: "Patent Filed: Course Recommendation Engine based on Performance and Interest",
    description: "Co-authored a patent for a customized recommendation framework utilizing student historical grades and cognitive interest profiling."
  }
];

export const languages: Language[] = [
  { name: "English", level: "Professional / Academic Proficiency", percentage: 95 },
  { name: "German", level: "B1 Intermediate", percentage: 60 },
  { name: "Tamil", level: "Native / Bilingual", percentage: 100 },
  { name: "Telugu", level: "Native / Bilingual", percentage: 100 },
  { name: "Hindi", level: "Conversational / Basic", percentage: 45 }
];
