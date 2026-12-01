export const github = "https://github.com/Kaustav-coder-hub";
export const linkedin =
  "https://www.linkedin.com/in/kaustav-chakraborty-2009292a9/";
export const projects = [
  {
    slug: "thermal-sr",
    title: "Thermal Satellite Image Super-Resolution",
    category: "APPLIED AI / REMOTE SENSING",
    subtitle: "Reconstructing detail beyond the sensor’s resolution.",
    contribution: "Collaborative project · AI development",
    description:
      "An applied AI investigation into reconstructing higher-resolution thermal satellite imagery from lower-resolution observations.",
    approach:
      "The implementation explores optical guidance, edge-preserving filtering and upsampling. Source also defines SRCNN and residual super-resolution networks; these definitions alone do not establish trained reconstruction performance.",
    boundary:
      "Spatial detail must be evaluated against genuine reference imagery. This experimental work does not imply ISRO deployment or endorsement.",
    tags: ["Computer Vision", "Thermal Imaging", "Python"],
    repo: "SIH-ISRO_Frontend_Hosting",
    problem: "Reconstructing detail beyond the sensor’s resolution.",
    group: "flagship",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "neurodetect",
    title: "NeuroDetect / AQMC",
    category: "MACHINE LEARNING RESEARCH",
    subtitle: "Different image conditions. Different model decisions.",
    contribution:
      "Primary Research Developer · collaborative academic research",
    description:
      "A study of HOG-SVM, ResNet18, EfficientNet-B0 and quality-aware model selection under original, noisy, blurred and low-contrast MRI inputs.",
    approach:
      "My work covers model development, AQMC v1/v2 routing and experimental evaluation. On the 46-image evaluation set, baseline accuracy was 82.61%, 86.96% and 91.30% respectively.",
    boundary:
      "The evaluation contains 18 no-tumor and 28 tumor images. Repeated test use and uncertain patient independence limit conclusions. AQMC does not consistently outperform the baselines; this is not clinical validation.",
    tags: ["HOG-SVM", "ResNet18", "EfficientNet-B0"],
    repo: null,
    problem: "Different image conditions. Different model decisions.",
    group: "flagship",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "preclick",
    title: "PreClick",
    category: "PREDICTIVE AI / HCI",
    subtitle: "Understanding intent before the click.",
    contribution: "Independently designed and developed",
    description:
      "An integrated predictive interaction system combining cursor behavior, machine learning and a Chrome browser extension. Winner at JISTECH 2K26.",
    approach:
      "I developed the concept, data collection, features, 200-tree Random Forest, backend, model integration, browser extension and interface. Features include position, speed, hover duration and target-related metadata.",
    boundary:
      "Prediction quality depends on when features become available. Target metadata requires leakage-aware evaluation; no predictive accuracy is claimed.",
    tags: ["Random Forest", "Python", "Chrome Extension"],
    repo: null,
    problem: "Understanding intent before the click.",
    group: "flagship",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "agent-reach",
    title: "Agent Reach",
    category: "AGENTIC AI",
    subtitle: "A response isn’t always an answer.",
    contribution: "Core AI & Adaptive Routing Developer · team project",
    description:
      "A semantic evaluation and adaptive fallback layer built on the open-source Agent Reach project. It checks the usefulness of retrieved content, then tries another backend when the answer falls short.",
    approach:
      "The extension normalizes retrieved content and passes it to a Gemma judge. Relevance, freshness, completeness and confidence inform the routing decision. Rejected results trigger another backend.",
    boundary:
      "The repository demo connects two real backends and deliberately gives the first a wrong-topic article. This demonstrates fallback; it is not a general reliability benchmark. Live evaluation depends on network access and API availability.",
    tags: ["Python", "Gemma", "Jina Reader"],
    repo: "Agent-Reach-Jisu-winner-opensource",
    problem: "A response isn’t always an answer.",
    group: "flagship",
    figure: "Semantic retrieval and fallback flow",
  },
  {
    slug: "therealeye",
    title: "TheRealEye",
    category: "DEEP LEARNING / MEDIA FORENSICS",
    subtitle: "Examining the authenticity of digital media.",
    contribution: "Independently designed and developed",
    description:
      "A deep learning project exploring visual representations for detecting potentially manipulated media.",
    approach:
      "The current inspected Flask application constructs a two-class ResNet18 and loads best_model.pt. It accepts image uploads, resizes RGB inputs to 224 × 224 and applies ImageNet normalization. A separate earlier application uses EfficientNet-B0 and video-frame sampling.",
    boundary:
      "Image classification is the current application workflow. The ResNet18 checkpoint has 11,177,538 parameters and passes strict state-dictionary loading and a CPU forward pass. Those structural checks do not establish classification accuracy or universal deepfake detection reliability.",
    tags: ["PyTorch", "ResNet18", "Flask"],
    repo: "DeepFakeDetection-model",
    problem: "Examining the authenticity of digital media.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "agentic-hr",
    title: "Agentic HR AI Assistant",
    category: "AGENTIC AI / NLP",
    subtitle: "From workplace questions to intelligent decisions.",
    contribution: "Independently designed and developed",
    description:
      "An HR assistant prototype combining retrieval-augmented generation, intent classification and intelligent request routing.",
    approach:
      "FastAPI routes informational queries through Sentence Transformer embeddings and FAISS retrieval. Hybrid ML and rule-based intent handling directs action requests to a structured response engine.",
    boundary:
      "The action engine produces structured payloads; it does not execute operations in a live HR management system.",
    tags: ["FastAPI", "FAISS", "React / TypeScript"],
    repo: "https://github.com/ktjnlpHClTechsAgenticAi/ktjnlpHClTechsAgenticAi",
    problem: "From workplace questions to intelligent decisions.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "veriframe",
    title: "VeriFrame",
    category: "MEDIA PROVENANCE",
    subtitle: "Every version has a history.",
    contribution: "Independently designed and developed",
    description:
      "A media provenance platform connecting image transformations to cryptographic fingerprints and parent–child records. Trace a version back to the media it came from.",
    approach:
      "Cloudinary processes media, the backend fingerprints the exact resulting bytes with SHA-256, and a blockchain service records each version and its parent. Verification compares the file with registered fingerprints.",
    boundary:
      "A matching fingerprint verifies a registered file version. It does not establish that the scene in an image is true, or independently prove who created it.",
    tags: ["Spring Boot", "Cloudinary", "SHA-256"],
    repo: "VeriFrame",
    problem: "Every version has a history.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "dixy",
    title: "DIXY",
    category: "JAVA CONCURRENCY",
    subtitle: "Making invisible concurrency failures visible.",
    contribution: "Runtime diagnostics",
    description:
      "A Java diagnostic project exploring thread relationships, lock dependencies and deadlock detection.",
    approach:
      "Thread and lock events feed dependency graphs and diagnostic views. The codebase includes graph services and virtual-thread pinning diagnostics.",
    boundary:
      "Diagnostics reveal concurrency problems; automatic deadlock resolution and production performance improvements are not claimed.",
    tags: ["Java", "JFR", "Dependency Graphs"],
    repo: null,
    problem: "Making invisible concurrency failures visible.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "samudranet",
    title: "SamudraNet",
    category: "MARINE BIODIVERSITY",
    subtitle: "Exploring biodiversity through data and geography.",
    contribution: "Independently designed and developed",
    description:
      "A marine species interface combining geographic exploration and species search, with workflows for image, otolith and eDNA analysis.",
    approach:
      "The frontend uses a Leaflet map, region navigation, scientific-name search and species markers. A separate backend repository supports the broader application.",
    boundary:
      "Sightings in the frontend are demonstration data. Image, otolith and eDNA classification routes exist; environmental graph generation remains a future extension.",
    tags: ["React", "Leaflet", "Python"],
    repo: "Samudranet_Frontend_Hosting",
    problem: "Exploring biodiversity through data and geography.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "trackbot",
    title: "TrackBot",
    category: "ROBOTICS / EMBEDDED SYSTEMS",
    subtitle: "Bringing inspection to physical infrastructure.",
    contribution: "Independently designed and developed",
    description:
      "A railway inspection prototype combining sensing, motor control and connected interfaces.",
    approach:
      "Project versions explore Arduino Uno, Raspberry Pi, ESP32-CAM, ultrasonic sensing and a Firebase dashboard. Arduino firmware implements distance sampling, trend checks and motor-stop behavior; hardware diagrams document the wider component architecture.",
    boundary:
      "An engineering prototype, not a certified railway safety system. Hardware integration and field validation are separate milestones.",
    tags: ["Arduino", "Ultrasonic Sensing", "Firebase"],
    repo: null,
    problem: "Bringing inspection to physical infrastructure.",
    group: "selected",
    figure: "Conceptual project relationships — not measured outputs",
  },
  {
    slug: "aerion-q",
    title: "AERION-Q",
    category: "ONGOING / EMBEDDED CONTROL",
    subtitle: "Building intelligence that takes flight.",
    contribution: "Ongoing independent engineering",
    description:
      "A quadcopter project exploring embedded communication, flight-control architecture and simulation-led development.",
    approach:
      "The design direction includes an Arduino Nano transmitter, NRF24L01 radio communication, brushless motors and ESCs. Arduino UNO Q onboard control and sensor integration are planned; a PX4 SITL environment is being explored.",
    boundary:
      "Hardware acquisition, firmware development, simulation setup and flight validation are distinct stages. Successful flight testing is not claimed.",
    tags: ["Quadcopter", "NRF24L01", "PX4 SITL"],
    repo: null,
    problem: "Building intelligence that takes flight.",
    group: "ongoing",
    figure: "Conceptual project relationships — not measured outputs",
  },
];
export const stages = [
  {
    name: "Retrieve",
    file: "executor.py",
    title: "Start with a source.",
    body: "A backend retrieves content for the query. The demo starts with Direct HTTP and can fall back to Jina Reader.",
  },
  {
    name: "Normalize",
    file: "normalizer.py",
    title: "Make the result readable.",
    body: "Raw content becomes a bounded text excerpt before evaluation. The documented judge input is capped at 12,000 characters.",
  },
  {
    name: "Evaluate",
    file: "judge.py",
    title: "Check meaning, not status.",
    body: "Gemma evaluates relevance, freshness, completeness and confidence. A successful request can still produce an inadequate answer.",
  },
  {
    name: "Route",
    file: "router.py",
    title: "Accept. Or try again.",
    body: "The router combines quality signals, accepts a useful result, or moves to another backend. If all evaluated candidates fail, it returns the highest-scoring rejected result. Without an evaluated result, it returns no verdict.",
  },
];
export const notes = [
  {
    title: "A response is not always an answer",
    tag: "RETRIEVAL",
    project: 3,
    body: "Transport success and semantic usefulness are different conditions. Agent Reach evaluates the retrieved content before choosing whether to accept it or try another source.",
  },
  {
    title: "Adaptive does not mean universally better",
    tag: "RESEARCH",
    project: 1,
    body: "AQMC v2 reached 84.78% on blurred inputs but 80.43% under noise and low contrast in the 46-image evaluation. Routing introduces its own decisions and trade-offs; the strongest fixed baseline remains an essential comparison.",
  },
];
