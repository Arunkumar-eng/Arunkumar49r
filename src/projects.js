const projects = [
  {
    id: 1,
    title: "ModelNova Fusion Studio — ML Platform for Edge Targets",
    category: "ML Infrastructure / Backend",
    description:
      "ML platform covering model training workflows, cloud compilation, device deployment and live inference. I work across Python/FastAPI services, asynchronous job orchestration with cancellation and recovery from partial failures, and experiment restoration with SQLite/SQLAlchemy.",
    used: ["Python", "FastAPI", "Go", "Docker", "Argo", "SQLite"],
    link: "",
    repo: "",
  },
  {
    id: 2,
    title: "Schema-Driven Go CLI & Streaming Inference",
    category: "Developer Tools / Systems",
    description:
      "Extended a Cobra-based Go CLI generated from OpenAPI 3.1 schemas with typed requests and device discovery, plus reusable Server-Sent Events handling that streams inference logs linked to sessions with bounded cleanup.",
    used: ["Go", "Cobra", "OpenAPI 3.1", "SSE", "WebSockets"],
    link: "",
    repo: "",
  },
  {
    id: 3,
    title: "Edge Model Compilation & Deployment",
    category: "Edge AI / Model Deployment",
    description:
      "Integrated STM32N6 compilation with cloud compilation, library packaging and firmware generation, validating INT8 models. Simplified Raspberry Pi deployment with verified archives and atomic writes — a refactor that removed 6,534 lines, backed by 47 tests.",
    used: ["PyTorch", "TensorFlow Lite", "ONNX", "ExecuTorch", "INT8"],
    link: "",
    repo: "",
  },
  {
    id: 4,
    title: "Patient-Specific Seizure Detection",
    category: "AI / Deep Learning",
    description:
      "Built a patient-specific seizure detection model using deep learning optimized for low computational complexity and real-time EEG analysis. Achieved 98.7% accuracy on the CHB-MIT dataset using a Transformer-based architecture with optimized electrode selection.",
    used: ["Python", "TensorFlow/Keras", "Streamlit", "NumPy", "Pandas"],
    link: "",
    repo: "https://github.com/Arunkumar-eng",
  },
];

export default projects;
