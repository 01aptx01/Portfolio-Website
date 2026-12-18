import { Project } from "./types";

export const projectsData: Project[] = [
  {
    "slug": "thai-legal-rag",
    "title": "Thai Legal Retrieval Benchmark",
    "category": "AI & ML",
    "role": "Information retrieval",
    "featured": true,
    "techStack": [
      "Python",
      "TF-IDF",
      "Word2Vec",
      "BGE-M3"
    ],
    "githubUrl": "https://github.com/01aptx01/ThaiLegalRAG-Embedding-NLPLab",
    "tagline": "How accurately can a search engine find the relevant section of Thai law?",
    "description": "The benchmark covers retrieval at the level of individual legal provisions.",
    "metrics": [
      "3,729 test questions · four retrieval methods",
      "Recall@5: BGE-M3 0.861 · TF-IDF 0.692"
    ],
    "evidenceUrl": "https://github.com/01aptx01/ThaiLegalRAG-Embedding-NLPLab/tree/main/docs/evaluation-results/test-20261205",
    "limitations": ["Results cover retrieval on the CCL benchmark, not answer generation. The timing is batch encoding and ranking on CPU, excluding shared tokenization and index construction.", "One vector per provision can miss specific details in long passages."],
    "benchmark": [
      { "method": "Binary BoW", "recall": "0.655", "mrr": "0.542", "latency": "0.295" },
      { "method": "TF-IDF", "recall": "0.692", "mrr": "0.558", "latency": "0.313" },
      { "method": "Word2Vec", "recall": "0.501", "mrr": "0.380", "latency": "0.283" },
      { "method": "BGE-M3", "recall": "0.861", "mrr": "0.741", "latency": "19.707" }
    ],
    "architecture": {
      "overview": "Each section of a statute forms one search result. The study compares four ways to represent the same text, from word counts to multilingual embeddings.",
      "keyComponents": [
        "Binary word counts and TF-IDF provide two lexical baselines.",
        "Word2Vec and BGE-M3 represent text as vectors."
      ]
    },
    "challenges": [
      {
        "problem": "How much did accuracy improve?",
        "solution": "On this benchmark, BGE-M3 achieved 0.861 Recall@5 compared with 0.692 for TF-IDF. TF-IDF was faster. These results measure retrieval only, before any answer generation."
      }
    ]
  },
  {
    "slug": "restaurant-reputation-intelligence",
    "title": "Restaurant Review Analysis",
    "category": "AI & ML",
    "role": "Thai NLP",
    "featured": true,
    "techStack": [
      "Python",
      "PyTorch",
      "XLM-RoBERTa",
      "XGBoost"
    ],
    "githubUrl": "https://github.com/01aptx01/Restaurant-Reputation-Intelligence-System",
    "tagline": "A comparison of sentiment models trained on Thai restaurant reviews from Wongnai.",
    "description": "The dataset consists of Thai restaurant reviews from Wongnai.",
    "metrics": [
      "Thai sentiment analysis",
      "XGBoost and XLM-RoBERTa"
    ],
    "limitations": ["A mismatch between text and star rating is a signal for review, not proof of fraud."],
    "architecture": {
      "overview": "The project examines how well a multilingual transformer handles the language customers use in restaurant reviews. A dashboard presents the results.",
      "keyComponents": [
        "The baseline uses TF-IDF and linguistic features.",
        "The transformer learns from the review text through fine-tuning."
      ]
    },
    "challenges": [
      {
        "problem": "What does the baseline tell us?",
        "solution": "Comparing the transformer with a simpler model helps assess whether the additional training effort is justified for this dataset."
      }
    ]
  },
  {
    "slug": "etf-volatility",
    "title": "ETF Volatility Pipeline",
    "category": "Data Engineering",
    "role": "Financial forecasting",
    "featured": true,
    "techStack": [
      "Python",
      "pandas",
      "Parquet",
      "Forecasting"
    ],
    "githubUrl": "https://github.com/01aptx01/datasci-and-dataen-project",
    "tagline": "A batch pipeline prepares daily price data for volatility forecasts and portfolio risk estimates.",
    "description": "The portfolio contains SPY, IEF, and GLD, representing equities, bonds, and gold.",
    "metrics": [
      "Three exchange-traded funds",
      "Daily price data · batch processing"
    ],
    "evidenceUrl": "https://github.com/01aptx01/datasci-and-dataen-project/blob/main/docs/ml-results/06_champion_adwin_only.md",
    "limitations": ["The dashboard reads a frozen snapshot. Automated hosting and prospective evaluation are outside the implemented workflow.", "Historical replay simulates label availability, but the later-downloaded source snapshot does not establish whether each price was available on its historical date."],
    "architecture": {
      "dataFlow": "Yahoo Finance → validation → curated Parquet → features and labels → training → historical replay → dashboard snapshot",
      "overview": "The pipeline checks price data for SPY, IEF, and GLD before creating training features and targets. Historical replay shows how forecasts would have performed over time.",
      "keyComponents": [
        "Yahoo Finance prices are checked against a data contract and an XNYS trading calendar before curated daily data is saved as Parquet.",
        "The pipeline forecasts volatility for each fund separately.",
        "Portfolio risk estimates combine information across the three funds."
      ]
    },
    "challenges": [
      {
        "problem": "Does the dashboard show live forecasts?",
        "solution": "The dashboard reads a saved snapshot. Readers can review the same results without running the training pipeline or downloading new prices."
      }
    ]
  },
  {
    "slug": "crop-recommendation",
    "title": "Crop Recommendation and Yield Prediction",
    "category": "AI & ML",
    "role": "Applied machine learning",
    "featured": true,
    "techStack": [
      "Python",
      "Machine Learning"
    ],
    "githubUrl": "https://github.com/01aptx01/crop-recommendation-system-for-smart-farming/tree/try-another",
    "tagline": "Two models address different farming decisions. One recommends a crop and the other estimates its yield.",
    "description": "A research prototype exploring crop classification and yield estimation.",
    "metrics": [
      "Crop classification",
      "Yield regression"
    ],
    "limitations": ["The linked branch describes a research prototype. Agricultural recommendations require validation before real-world use."],
    "architecture": {
      "overview": "This research prototype explores a two-stage workflow for crop recommendations and yield estimates.",
      "keyComponents": [
        "The classifier returns a crop category.",
        "The regression model estimates a numerical yield."
      ]
    },
    "challenges": [
      {
        "problem": "How should the models be evaluated?",
        "solution": "A correct crop recommendation is a category match. Yield estimates require a measure of how far predictions fall from observed values."
      }
    ]
  },
  {
    "slug": "capstone-distributed-vending",
    "title": "Distributed Vending System",
    "category": "Software Engineering",
    "role": "IoT systems",
    "featured": true,
    "techStack": [
      "Python",
      "TypeScript",
      "Socket.IO"
    ],
    "githubUrl": "https://github.com/01aptx01/Capstone-Project",
    "tagline": "A central server coordinates Raspberry Pi controllers across vending machines.",
    "description": "The capstone covers device communication, monitoring, and local hardware control.",
    "metrics": [
      "Raspberry Pi controllers",
      "Remote monitoring"
    ],
    "architecture": {
      "overview": "Each machine runs a Python agent that handles physical devices locally. The server communicates with the agents over Socket.IO.",
      "keyComponents": [
        "The local agent handles NFC input and indicator lights.",
        "The server coordinates commands and receives device updates."
      ]
    },
    "challenges": [
      {
        "problem": "Why separate hardware control from the server?",
        "solution": "Keeping device logic on the Raspberry Pi lets the web application work with commands and status updates without managing hardware pins directly."
      }
    ]
  },
  {
    "slug": "async-task-queue",
    "title": "Asynchronous Task Queue",
    "category": "Software Engineering",
    "role": "Background processing",
    "featured": true,
    "techStack": [
      "Flask",
      "Redis",
      "Celery",
      "Docker"
    ],
    "githubUrl": "https://github.com/01aptx01/practice-queue-and-container",
    "tagline": "A live dashboard tracks background jobs as workers process a queue under load.",
    "description": "The test environment simulates jobs with varying workloads in Docker containers. The repository includes Locust for load testing.",
    "metrics": [
      "Background workers",
      "Live queue monitoring"
    ],
    "architecture": {
      "overview": "Flask accepts jobs and Celery workers process them independently. Redis stores queue state and results.",
      "keyComponents": [
        "Celery retries jobs after transient failures.",
        "Socket.IO delivers updates to the dashboard."
      ]
    },
    "challenges": [
      {
        "problem": "How does the dashboard handle multiple viewers?",
        "solution": "One background process reads the queue state and broadcasts it to connected clients. Each new viewer can receive updates without polling Redis separately."
      }
    ]
  },
  {
    "slug": "algo-knights-tour",
    "title": "Knight’s Tour",
    "githubUrl": "https://github.com/01aptx01/algo-knights-tour",
    "tagline": "An interactive comparison of two approaches to the knight’s tour problem.",
    "description": "Algorithm visualization",
    "category": "Software Engineering",
    "featured": false,
    "techStack": [
      "WebGL",
      "JavaScript"
    ],
    "role": "Algorithm visualization",
    "metrics": [
      "Warnsdorff’s heuristic",
      "Recursive backtracking"
    ],
    "architecture": {
      "overview": "An interactive comparison of two approaches to the knight’s tour problem.",
      "keyComponents": [
        "Warnsdorff’s heuristic",
        "Recursive backtracking"
      ]
    },
    "challenges": []
  },
  {
    "slug": "network-intrusion-detection",
    "title": "Network Intrusion Detection",
    "githubUrl": "https://github.com/01aptx01/Network-Intrusion-Detection-System",
    "tagline": "A classification study that distinguishes normal network traffic from suspicious activity.",
    "description": "Traffic classification",
    "category": "AI & ML",
    "featured": false,
    "techStack": [
      "Python",
      "scikit-learn"
    ],
    "role": "Traffic classification",
    "metrics": [
      "Binary classification",
      "Network traffic features"
    ],
    "architecture": {
      "overview": "A classification study that distinguishes normal network traffic from suspicious activity.",
      "keyComponents": [
        "Binary classification",
        "Network traffic features"
      ]
    },
    "challenges": []
  }
];

export const featuredProjects = projectsData.filter(project => project.featured);
