export const personalInfo = {
  name: "Sourabh Dewangan",
  headline: "Computer Science Engineer | Data Science Enthusiast",
  subHeadline: "I build practical solutions using Python, Machine Learning, Data Analytics and modern technologies.",
  availability: "Open to Internships & Entry-Level Opportunities",
  location: "India",
  email: "saurabhdewangan686@gmail.com",
  linkedin: "https://www.linkedin.com/in/sourabh0703/",
  github: "https://github.com/s0urabh0703",
  resumePath: "/resume.pdf",
  bio: "I am a Computer Science and Engineering student specializing in Data Science at Amity University Madhya Pradesh. Passionate about solving real-world problems through technology, programming, and data analytics, I bring practical exposure to Python, C++, Java, machine learning algorithms, and modern databases. I focus on building reliable software and data-driven systems.",
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering",
    specialization: "Data Science",
    university: "Amity University Madhya Pradesh, Gwalior",
    batch: "2023 - 2027",
    cgpa: "7.36"
  }
};

export const skillsData = [
  {
    id: "lang",
    category: "Programming Languages",
    icon: "code",
    skills: [
      { name: "Python", level: "Hands-on Experience" },
      { name: "Java", level: "Working Knowledge" },
      { name: "C++", level: "Working Knowledge" },
      { name: "JavaScript", level: "Working Knowledge" },
      { name: "SQL", level: "Hands-on Experience" }
    ]
  },
  {
    id: "ml",
    category: "Data Science & Machine Learning",
    icon: "cpu",
    skills: [
      { name: "Machine Learning", level: "Hands-on Experience" },
      { name: "Scikit-learn", level: "Hands-on Experience" },
      { name: "NumPy", level: "Hands-on Experience" },
      { name: "Pandas", level: "Hands-on Experience" },
      { name: "Scikit-learn", level: "Hands-on Experience" },
      { name: "Neural Networks (MLP)", level: "Working Knowledge" },
      { name: "Classification & Regression", level: "Hands-on Experience" },
      { name: "K-Means & GMM Clustering", level: "Working Knowledge" },
      { name: "Locally Weighted Regression", level: "Working Knowledge" },
      { name: "Data Preprocessing & EDA", level: "Hands-on Experience" }
    ]
  },
  {
    id: "analytics",
    category: "Data Analytics & Business Intelligence",
    icon: "bar-chart",
    skills: [
      { name: "Microsoft Excel", level: "Hands-on Experience" },
      { name: "Tableau", level: "Hands-on Experience" },
      { name: "Power BI", level: "Working Knowledge" },
      { name: "Matplotlib", level: "Hands-on Experience" },
      { name: "Seaborn", level: "Hands-on Experience" },
      { name: "Google BigQuery", level: "Familiar" }
    ]
  },
  {
    id: "web",
    category: "Web & API Development",
    icon: "globe",
    skills: [
      { name: "HTML5", level: "Hands-on Experience" },
      { name: "CSS3", level: "Hands-on Experience" },
      { name: "JavaScript", level: "Working Knowledge" },
      { name: "Bootstrap", level: "Working Knowledge" },
      { name: "Python Flask", level: "Hands-on Experience" },
      { name: "FastAPI", level: "Working Knowledge" },
      { name: "React.js", level: "Working Knowledge" },
      { name: "Tailwind CSS", level: "Hands-on Experience" },
      
    ]
  },
  {
    id: "db",
    category: "Databases & Storage",
    icon: "database",
    skills: [
      { name: "SQL", level: "Hands-on Experience" },
      { name: "MySQL", level: "Hands-on Experience" },
      { name: "SQLite", level: "Hands-on Experience" },
      { name: "MongoDB", level: "Working Knowledge" },
      { name: "PostgreSQL", level: "Familiar" }
    ]
  },
  {
    id: "tools",
    category: "Cloud, Tools & Libraries",
    icon: "terminal",
    skills: [
      { name: "Git & GitHub", level: "Hands-on Experience" },
      { name: "VS Code & Jupyter Notebook", level: "Hands-on Experience" },
      { name: "Jupyter Notebook", level: "Hands-on Experience" },
      { name: "NetworkX", level: "Working Knowledge" },
      { name: "Google Cloud Platform", level: "Familiar" },
      { name: "Vertex AI & Dataplex", level: "Familiar" },
      { name: "Microsoft Fabric OneLake", level: "Familiar" }
    ]
  }
];

export const projectsData = [
  
{
  id: "ashraya",
  name: "ASHRAYA – AI-Driven Social Impact & Resource Distribution Platform",

  category: "Web Development",
  displayCategory: "Full Stack | Data Science | Agentic AI",
  badge: "AI for Social Impact",
  status: "In Development",
  domain: "Social Impact | Artificial Intelligence | Resource Intelligence",
  context: "Intelligent Resource Allocation, Food Waste Reduction & Community Support",

  description:
    "An AI-driven social impact platform designed to connect donors, NGOs, volunteers, and communities through intelligent resource matching, demand forecasting, inventory analytics, and transparent distribution workflows.",

  overview:
    "ASHRAYA is an AI-enabled, full-stack social impact platform designed to bridge the gap between available resources and communities in need. Originally conceptualized as FoodLoop for surplus food redistribution, it has evolved into a broader resource intelligence ecosystem covering food and essential-item donations, inventory management, demand forecasting, geospatial resource matching, volunteer coordination, and disaster relief. The platform aims to combine data science, machine learning, and Agentic AI to optimize resource allocation, reduce wastage, and enable measurable social impact.",

  problem:
    "Significant quantities of edible food and essential resources are wasted while communities continue to face food insecurity and resource shortages. Existing donation systems often rely on fragmented communication, manual coordination, inefficient inventory management, and limited transparency. Organizations also lack predictive intelligence to anticipate demand, identify potential surplus, and allocate resources efficiently. During emergencies, these challenges become more critical due to delayed communication and unverified information.",

  solution:
    "ASHRAYA proposes a centralized intelligent platform connecting donors, NGOs, volunteers, and community organizations through structured donation, verification, matching, and distribution workflows. By integrating inventory analytics, machine learning, geospatial intelligence, and AI-powered assistance, the platform aims to identify potential surplus, forecast resource demand, recommend suitable recipients, coordinate deliveries, and track verified social impact. Human oversight remains essential for food safety, emergency verification, and consequential decisions.",

  keyFeatures: [
    "Centralized food donation and redistribution system connecting donors, NGOs, community kitchens, and shelters.",
    "Role-based access and dedicated dashboards for donors, recipient organizations, volunteers, and administrators.",
    "Intelligent resource matching based on availability, demand, geographic proximity, urgency, and recipient capacity.",
    "Inventory management with batch-level tracking, near-expiry alerts, stock monitoring, and surplus identification.",
    "AI-powered demand forecasting and food waste risk analysis using historical consumption and inventory data.",
    "Agentic AI grocery assistant for budget-aware grocery planning, inventory-based recommendations, and purchase optimization.",
    "Geospatial community needs portal for discovering nearby donations, verified requests, NGOs, and distribution points.",
    "Volunteer coordination with task assignments, pickup and delivery tracking, and reliability history.",
    "Multi-resource donation management supporting clothing, blankets, hygiene kits, and essential supplies.",
    "Emergency reporting and disaster relief coordination through verified, location-based resource requests.",
    "Social impact analytics dashboards for resource distribution, fulfillment rates, operational efficiency, and waste reduction.",
    "Planned monetary donation workflows with transparent fund allocation, evidence-based reporting, and audit trails."
  ],

  technicalArchitecture:
    "The proposed architecture uses Python and Flask for backend services, REST APIs for communication, and MySQL for relational data management. The frontend uses HTML, CSS, JavaScript, and Bootstrap 5 for responsive, role-specific interfaces. Pandas and NumPy support data preprocessing and exploratory analysis, while Scikit-learn supports demand forecasting and predictive analytics. Leaflet enables geospatial visualization and location-based resource discovery. A modular architecture integrates donation management, inventory intelligence, resource matching, volunteer coordination, and future Agentic AI capabilities through shared data models and secure application workflows.",

  contribution:
    "Collaborative development and system design of an AI-enabled social impact platform, with a proposed focus on backend engineering, database architecture, data analytics, machine learning, and intelligent resource allocation.",

  contributionDetails: [
    "Design modular backend architecture and REST API contracts using Python and Flask.",
    "Design relational database schemas for users, organizations, donations, inventory, resource requests, and volunteer assignments.",
    "Develop secure authentication, role-based authorization, and structured resource distribution workflows.",
    "Design rule-based resource matching using geographic proximity, availability, urgency, quantity, and recipient requirements.",
    "Develop data preprocessing and exploratory data analysis workflows using Pandas and NumPy.",
    "Explore machine learning models for demand forecasting, surplus estimation, and food waste risk assessment.",
    "Design geospatial analytics and location-based resource discovery using Leaflet.",
    "Plan Agentic AI workflows for inventory-aware grocery planning, budget optimization, and intelligent recommendations.",
    "Design analytical dashboards to monitor donation fulfillment, resource utilization, and measurable social impact.",
    "Collaborate through Git and GitHub using modular development, feature branches, API contracts, and integration testing."
  ],

  technologyStack: {
    "Backend Development": [
      "Python",
      "Flask",
      "REST APIs",
      "SQLAlchemy"
    ],
    "Database & Data Management": [
      "MySQL",
      "SQL",
      "Relational Database Design",
      "Data Validation"
    ],
    "Frontend Development": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap 5"
    ],
    "Data Science & Analytics": [
      "Python",
      "Pandas",
      "NumPy",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Matplotlib",
      "Plotly"
    ],
    "Machine Learning & Predictive Analytics (Planned)": [
      "Scikit-learn",
      "Regression",
      "Random Forest",
      "Time-Series Forecasting",
      "Demand Forecasting",
      "Model Evaluation"
    ],
    "Geospatial Intelligence": [
      "Leaflet",
      "Geolocation",
      "Location-Based Resource Matching",
      "Geospatial Visualization"
    ],
    "Generative AI & Agentic AI (Planned)": [
      "Large Language Models",
      "AI Tool Calling",
      "Agentic Workflows",
      "Intelligent Recommendations",
      "Human-in-the-Loop AI"
    ],
    "Development & Collaboration Tools": [
      "VS Code",
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "pytest"
    ]
  },

  dataScienceFutureScope: [
    {
      title: "Predictive Analytics & Inventory Intelligence",
      description:
        "Apply machine learning and time-series forecasting to predict resource demand, identify potential surplus, assess food waste risk, and optimize inventory planning."
    },
    {
      title: "Geospatial Intelligence & Resource Optimization",
      description:
        "Develop intelligent resource matching using location, urgency, availability, and recipient requirements, supported by geospatial analytics and social impact dashboards."
    },
    {
      title: "Agentic AI & Intelligent Decision Support",
      description:
        "Build AI-powered assistants for budget-aware grocery planning, inventory optimization, resource recommendations, and emergency report prioritization with human oversight."
    }
  ],

  vision:
    "Build an intelligent, transparent, and scalable social impact ecosystem where available resources are efficiently connected with communities in need. By combining full-stack engineering, data science, machine learning, geospatial intelligence, and responsible Agentic AI, ASHRAYA aims to reduce resource wastage, improve distribution efficiency, strengthen community coordination, and enable evidence-based social impact. Its long-term vision extends beyond food redistribution toward comprehensive community resource management, disaster relief coordination, and transparent charitable contributions.",

  stack: [
    "Python",
    "Flask",
    "MySQL",
    "SQL",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "REST APIs",
    "JavaScript",
    "Bootstrap",
    "Leaflet",
    "Agentic AI"
  ],

  github: null,
  liveDemo: null,

  highlights: [
    "AI-Driven Social Impact & Resource Distribution Platform",
    "Intelligent Food Donation and Resource Matching",
    "Predictive Demand Forecasting and Inventory Intelligence",
    "Geospatial Analytics and Location-Based Resource Discovery",
    "Agentic AI-Powered Grocery Planning",
    "NGO Verification and Volunteer Coordination",
    "Emergency Response and Disaster Relief Coordination",
    "Data-Driven Social Impact and Transparent Distribution"
  ]
},


    
{
  id: "nexus-sentinel",
  name: "NEXUS SENTINEL – Autonomous Business Intelligence & Revenue Protection Platform",

  category: "Data Science",
  displayCategory: "Data Science | Analytics | Agentic AI",
  badge: "AI-Powered Business Intelligence",
  status: "In Development",
  domain: "Business Intelligence | Financial Analytics | Agentic AI",
  context: "Autonomous Business Investigation, Risk Intelligence & Revenue Protection",

  description:
    "An AI-powered business intelligence platform that combines SQL analytics, machine learning, financial reconciliation, and multi-agent AI workflows to detect anomalies, investigate potential revenue leakage, quantify financial exposure, and generate evidence-backed business insights.",

  overview:
    "NEXUS SENTINEL is an end-to-end Business Intelligence and Investigation Platform designed to transform raw business data into actionable intelligence. It combines revenue analytics, customer insights, marketing performance, inventory intelligence, and financial discrepancy investigation in one unified system. Its specialized LeakHunter engine focuses on potential revenue leakage, unusual discounts, refund discrepancies, payment mismatches, and margin erosion. Using validated SQL queries, Python analytics, machine learning, graph analysis, and Agentic AI, the platform aims to investigate unusual business patterns, connect supporting evidence, estimate potential financial exposure, and recommend corrective actions for human review.",

  problem:
    "Businesses often rely on disconnected dashboards and reports to monitor revenue, customers, marketing, inventory, and financial transactions. Traditional dashboards can highlight unusual changes but rarely investigate their underlying causes across multiple business domains. Basic anomaly detection can flag suspicious records without verifying discrepancies, connecting supporting evidence, or estimating financial impact. This creates challenges in identifying revenue leakage, understanding profitability changes, prioritizing risks, and making evidence-based decisions.",

  solution:
    "NEXUS SENTINEL proposes a unified analytics and investigation platform that monitors business KPIs, detects unusual patterns, examines underlying transactions, and coordinates specialized analytical workflows. Its LeakHunter engine investigates potential financial discrepancies, while the Agentic AI orchestrator delegates tasks to domain-specific tools, validates analytical results, connects evidence, and generates structured investigation reports. The platform is designed to distinguish verified facts from hypotheses and keep consequential business decisions under human approval.",

  keyFeatures: [
    "Executive Command Center for revenue, sales, profitability, refunds, discounts, and business KPI monitoring.",
    "Revenue Intelligence for trend analysis, growth comparisons, product performance, and profit variance investigation.",
    "LeakHunter Financial Protection Engine for potential discount anomalies, refund discrepancies, payment mismatches, and margin erosion.",
    "Customer Intelligence for RFM segmentation, repeat purchases, retention analysis, and customer behavior insights.",
    "Marketing Intelligence for campaign performance, coupon effectiveness, channel comparisons, and marketing ROI where data permits.",
    "Inventory Intelligence for demand forecasting, stockout risk, inventory turnover, and replenishment analysis when suitable data is available.",
    "Machine Learning for anomaly detection, forecasting, customer segmentation, and explainable predictive analysis.",
    "Agentic AI Investigation Center for natural-language business questions, investigation planning, tool calling, and multi-agent orchestration.",
    "Evidence-linked investigation reports containing SQL results, affected records, calculations, risk indicators, and recommended actions.",
    "Investigation Case Management with severity levels, evidence tracking, approval workflows, audit logs, and outcome verification.",
    "Interactive dashboards and automated reporting using Streamlit, Plotly, and Power BI.",
    "Data quality validation and financial reconciliation to improve the reliability of business metrics and investigation results."
  ],

  technicalArchitecture:
    "The proposed architecture uses Streamlit for the interactive frontend, FastAPI for backend APIs, MySQL for structured business data, and Python-based analytics services for ETL, KPI calculations, reconciliation, and machine learning. LangGraph coordinates stateful Agentic AI workflows, while an LLM integration such as the Gemini API supports investigation planning and evidence-grounded report generation. Specialized tools provide controlled access to SQL queries, statistical analysis, forecasting, graph analytics, and reporting. Power BI connects to suitable analytical views for management reporting. Analytical agents are designed to use validated, read-only database access, with human approval required for consequential actions.",

  contribution:
    "Planned end-to-end development of a modular Business Intelligence and Financial Investigation Platform, integrating data engineering, SQL analytics, machine learning, explainable AI, and tool-using Agentic AI workflows.",

  contributionDetails: [
    "Design a relational MySQL schema for e-commerce transactions, customers, products, sellers, payments, reviews, and delivery records.",
    "Build a repeatable ETL pipeline for data extraction, cleaning, transformation, loading, and data quality validation.",
    "Develop reusable SQL queries and Python modules for revenue analysis, profitability metrics, customer behavior, refunds, and financial reconciliation.",
    "Implement LeakHunter investigation rules to identify potential discount irregularities, refund inconsistencies, payment mismatches, and unusual margin patterns.",
    "Develop and evaluate machine learning methods for anomaly detection, customer segmentation, and demand or revenue forecasting where the data supports them.",
    "Use NetworkX for graph-based relationship analysis and SHAP or suitable alternatives for model explainability where appropriate.",
    "Build a LangGraph-based orchestrator that coordinates specialist tools, manages investigation state, and combines validated analytical findings.",
    "Integrate an LLM through structured tool calling to interpret business questions and produce evidence-grounded investigation reports.",
    "Create interactive Streamlit dashboards and Power BI reports for business performance, financial risk, and investigation insights.",
    "Implement unit tests, financial calculation checks, audit logging, safe SQL execution, and controlled synthetic scenarios for evaluation."
  ],

  technologyStack: {
    "Programming & Data Analysis": [
      "Python",
      "SQL",
      "Pandas",
      "NumPy"
    ],
    "Database & Data Engineering": [
      "MySQL",
      "ETL Pipelines",
      "Data Validation",
      "SQL Views"
    ],
    "Business Intelligence & Visualization": [
      "Power BI",
      "DAX",
      "Streamlit",
      "Plotly",
      "Matplotlib"
    ],
    "Machine Learning & Statistics": [
      "Scikit-learn",
      "Isolation Forest",
      "Time-Series Forecasting",
      "RFM Analysis",
      "Statistical Anomaly Detection"
    ],
    "Generative AI & Agentic AI (Planned)": [
      "LLM Tool Calling",
      "Gemini API",
      "LangGraph",
      "Multi-Agent Orchestration",
      "Structured Outputs"
    ],
    "Explainable AI & Graph Analytics": [
      "SHAP",
      "NetworkX",
      "Graph Analytics",
      "Evidence-Based Investigation"
    ],
    "Backend & API Development": [
      "FastAPI",
      "REST APIs",
      "Pydantic"
    ],
    "Testing & Development Tools": [
      "pytest",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook"
    ]
  },

  dataScienceFutureScope: [
    {
      title: "Business Intelligence & Financial Analytics",
      description:
        "Analyze revenue trends, profitability, customer behavior, and potential revenue leakage using SQL, Python, and Power BI dashboards."
    },
    {
      title: "Machine Learning & Predictive Intelligence",
      description:
        "Apply anomaly detection, customer segmentation, demand forecasting, and graph analytics to identify unusual patterns and predict business risks."
    },
    {
      title: "Agentic AI & Automated Investigations",
      description:
        "Build AI agents that investigate business anomalies, validate transaction-level evidence, estimate potential financial exposure, and generate actionable reports for human review."
    }
  ],

  vision:
    "Transform traditional business reporting into an intelligent, evidence-driven decision-support system. NEXUS SENTINEL aims to connect business analytics, financial investigation, machine learning, and Agentic AI in one platform that helps organizations understand performance changes, identify potential discrepancies, prioritize risks, and make informed decisions. Its goal is not merely to detect anomalies, but to investigate them systematically, quantify potential impact, and maintain a traceable evidence trail from detection to human-reviewed action.",

  stack: [
    "Python",
    "SQL",
    "MySQL",
    "Pandas",
    "NumPy",
    "Power BI",
    "Scikit-learn",
    "FastAPI",
    "Streamlit",
    "LangGraph",
    "Generative AI",
    "NetworkX"
  ],

  github: null,
  liveDemo: null,

  highlights: [
    "Unified Business Intelligence and Revenue Protection Platform",
    "LeakHunter Financial Investigation Engine",
    "SQL-Driven Analytics and Financial Reconciliation",
    "Machine Learning and Explainable AI",
    "Evidence-Grounded Agentic AI Workflows",
    "Multi-Agent Investigation and Case Management",
    "Interactive Dashboards and Decision Support",
    "Human-in-the-Loop Approval and Auditability"
  ]
},


  {
  id: "chhatravani",
  name: "Chhatravani – Multi-College Grievance & Institutional Intelligence Platform",

  category: "Web Development",
  displayCategory: "Full Stack | Data Science & Analytics",
  badge: "Full Stack + Analytics",
  status: "In Development",
  domain: "Education Technology | Institutional Accountability",
  context: "Multi-College Grievance Management & Institutional Performance",

  description:
    "A centralized grievance management platform that digitizes student complaint handling, supports institutional accountability, and aims to transform grievance records into actionable insights through data analytics.",

  overview:
    "Chhatravani is a multi-college grievance management platform designed to make student complaint handling more transparent, structured, and accountable. Students can submit complaints, attach supporting evidence, and track their progress. The platform is also being designed to use grievance data to identify recurring institutional issues, monitor resolution performance, and support data-driven administrative decisions.",

  problem:
    "Traditional college grievance systems often depend on paperwork, informal communication, or unmonitored email threads. This makes it difficult for students to track complaints and know whether action has been taken. Institutions also lack consolidated data to identify recurring problems, compare departmental performance, and understand complaint resolution patterns.",

  solution:
    "Chhatravani proposes a centralized digital platform connecting students, college administrators, and higher authorities through a structured grievance workflow. It provides complaint submission, evidence uploads, status tracking, and a foundation for multi-level escalation. Its planned analytics capabilities will help institutions understand complaint trends and evaluate grievance resolution performance.",

  keyFeatures: [
    "Student registration, login, and profile management.",
    "College-linked student accounts and structured grievance submission.",
    "Categorized complaints with supporting image and document evidence.",
    "Complaint records with tracking information and status management.",
    "Administrative dashboard for managing submitted grievances.",
    "Centralized grievance records that can support future institutional analytics."
  ],

  technicalArchitecture:
    "The application uses a Python Flask backend, a MySQL relational database, and a browser-based frontend. Flask handles application routes and business logic, while Flask-SQLAlchemy manages database interactions. The frontend uses HTML, CSS, JavaScript, and Bootstrap to provide the user interface.",

  contribution:
    "Worked on the full-stack foundation, including backend development, database integration, authentication, and grievance submission workflows.",

  contributionDetails: [
    "Developed backend routes and application logic using Python and Flask.",
    "Implemented user authentication with Flask-Login and secure password hashing using Werkzeug.",
    "Designed and managed relational database operations using Flask-SQLAlchemy and MySQL.",
    "Worked on student registration, login, and profile management.",
    "Developed complaint submission workflows and supporting evidence upload functionality.",
    "Used Pillow for image handling and validation."
  ],

  technologyStack: {
    "Backend Development": [
      "Python",
      "Flask",
      "Flask-Login",
      "Flask-SQLAlchemy"
    ],
    "Database Management": [
      "MySQL",
      "SQL"
    ],
    "Frontend Development": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap 5"
    ],
    "Security & File Handling": [
      "Werkzeug",
      "Pillow"
    ],
    "Data Science & Analytics (Planned)": [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TF-IDF",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Tableau"
    ],
    "Development Tools": [
      "VS Code",
      "Git",
      "GitHub"
    ]
  },

  dataScienceFutureScope: [
    {
      title: "Grievance Analytics & BI Dashboards",
      description:
        "Analyze complaint trends, department-wise issues, resolution rates, and institutional performance using Python, SQL, Power BI, and Tableau."
    },
    {
      title: "Machine Learning & Intelligent Insights",
      description:
        "Explore complaint classification, duplicate complaint detection using TF-IDF and cosine similarity, and resolution-time prediction."
    },
    {
      title: "Institutional Intelligence & Escalation",
      description:
        "Develop performance indicators and multi-level escalation workflows to monitor unresolved complaints and improve institutional accountability."
    }
  ],

  vision:
    "Transform traditional grievance management into a transparent, accountable, and data-driven system. By combining structured complaint workflows with analytics and machine learning, Chhatravani aims to help institutions identify recurring problems, monitor resolution performance, and make evidence-based administrative decisions.",

  stack: [
    "Python",
    "Flask",
    "MySQL",
    "SQL",
    "JavaScript",
    "Bootstrap",
    "Pandas",
    "Scikit-learn"
  ],

  github: null,
  liveDemo: null,

  highlights: [
    "Multi-college grievance management concept",
    "Role-based institutional workflow",
    "Structured complaint records and evidence uploads",
    "Planned data analytics and machine learning integration"
  ]
  },


  
{
  id: "fakenewsai",
  name: "FakeNewsAI – Fake News & AI-Generated Media Detection System",

  category: "Data Science",
  displayCategory: "Machine Learning | Deep Learning | NLP | Computer Vision",
  badge: "AI-Powered Misinformation Detection",
  status: "In Development",
  domain: "Artificial Intelligence | Digital Media Integrity | Misinformation Detection",
  context: "Text Classification, AI-Generated Image Detection & Explainable AI",

  description:
    "An AI-powered media analysis platform that combines natural language processing, deep learning, computer vision, and explainable AI to identify potentially misleading news articles and AI-generated images.",

  overview:
    "FakeNewsAI is a dual-module artificial intelligence application designed to address digital misinformation and AI-generated visual content. The system combines text classification using natural language processing with image classification using the EfficientNetB0 convolutional neural network. It incorporates a hybrid keyword-based scoring mechanism for news analysis and explores Grad-CAM heatmaps for interpretable image predictions. Both detection pipelines are integrated into a Flask-based web application with dedicated interfaces for text and image analysis.",

  problem:
    "The rapid spread of misinformation across digital platforms and the increasing availability of generative AI tools make it difficult to distinguish authentic content from misleading or synthetically generated media. Manual verification can be time-consuming, while conventional classification systems often lack interpretability and struggle to generalize across unfamiliar content, news sources, and image-generation techniques.",

  solution:
    "FakeNewsAI combines NLP-based text classification and CNN-based image classification within a unified web application. The text detection pipeline analyzes linguistic patterns and incorporates rule-based scoring, while the image detection pipeline uses transfer learning with EfficientNetB0 to distinguish real photographs from AI-generated images. Grad-CAM is explored to visualize image regions influencing model predictions, supporting more transparent and interpretable AI-assisted media analysis.",

  keyFeatures: [
    "NLP-based fake news classification using trained binary text-classification models.",
    "AI-generated image detection using EfficientNetB0 and convolutional neural networks.",
    "Transfer learning using ImageNet-pretrained visual feature extraction.",
    "Hybrid text-classification approach combining neural model predictions with keyword-based heuristic scoring.",
    "Text and image preprocessing pipelines for model training and inference.",
    "Grad-CAM-based explainability for visualizing influential image regions.",
    "Model-generated classification scores and uncertainty-aware result presentation.",
    "Flask-based web application with separate text and image analysis interfaces.",
    "Model evaluation using accuracy, precision, recall, F1-score, and confusion matrices.",
    "Model debugging and validation to investigate prediction bias, preprocessing inconsistencies, and generalization challenges."
  ],

  technicalArchitecture:
    "The application uses a Python Flask backend that integrates separate text and image classification pipelines. News datasets are processed using Pandas and appropriate NLP preprocessing techniques before being passed to a TensorFlow/Keras-based binary classifier. The image pipeline uses OpenCV and NumPy for image preprocessing, with an ImageNet-pretrained EfficientNetB0 CNN and a custom binary classification head for AI-generated image detection. Grad-CAM is explored for visual model interpretation. HTML and CSS provide the user interface, while Flask manages input validation, model inference, file uploads, and dedicated result pages.",

  contribution:
    "Worked on end-to-end AI application development, including dataset preparation, model training, natural language processing, computer vision, transfer learning, explainable AI, and Flask-based model integration.",

  contributionDetails: [
    "Prepared and processed labelled fake and real news datasets using Python and Pandas.",
    "Worked on text preprocessing, numerical text representation, and binary news classification using TensorFlow and Keras.",
    "Developed a hybrid scoring approach combining model predictions with keyword-based linguistic indicators.",
    "Worked with labelled real and AI-generated image datasets for computer vision model training.",
    "Applied transfer learning using ImageNet-pretrained EfficientNetB0 and a custom binary classification head.",
    "Developed image preprocessing workflows involving resizing, RGB conversion, and model-compatible pixel transformations.",
    "Worked on Grad-CAM implementation for explainable image classification and visual interpretation.",
    "Integrated text and image classification pipelines into a Flask-based web application.",
    "Developed separate result interfaces for news classification and AI-generated image analysis.",
    "Investigated model bias, inconsistent predictions, dataset organization, preprocessing mismatches, and Grad-CAM integration errors."
  ],

  technologyStack: {
    "Programming & Data Processing": [
      "Python",
      "Pandas",
      "NumPy",
      "Data Preprocessing"
    ],
    "Natural Language Processing": [
      "NLP",
      "Text Preprocessing",
      "Text Classification",
      "Feature Extraction",
      "Keyword-Based Analysis",
      "Hybrid Classification"
    ],
    "Machine Learning & Deep Learning": [
      "TensorFlow",
      "Keras",
      "Neural Networks",
      "Binary Classification",
      "Transfer Learning",
      "Sigmoid Activation"
    ],
    "Computer Vision": [
      "OpenCV",
      "EfficientNetB0",
      "Convolutional Neural Networks",
      "ImageNet",
      "Image Preprocessing",
      "Visual Feature Extraction"
    ],
    "Explainable AI": [
      "Grad-CAM",
      "Class Activation Mapping",
      "Heatmap Visualization",
      "Model Interpretability"
    ],
    "Model Evaluation & Validation": [
      "Accuracy",
      "Precision",
      "Recall",
      "F1-Score",
      "Confusion Matrix",
      "Model Generalization"
    ],
    "Web Development": [
      "Flask",
      "HTML5",
      "CSS3",
      "Model Inference",
      "File Upload Handling"
    ],
    "Development Tools": [
      "VS Code",
      "Jupyter Notebook",
      "Kaggle",
      "Git",
      "GitHub"
    ]
  },

  dataScienceFutureScope: [
    {
      title: "Advanced NLP & Evidence-Based Fact-Checking",
      description:
        "Explore transformer-based language models such as BERT and RoBERTa, combined with trusted information sources and evidence retrieval for context-aware misinformation analysis."
    },
    {
      title: "Deep Learning & Multimodal Media Detection",
      description:
        "Improve AI-generated image detection through model fine-tuning, diverse training datasets, cross-dataset validation, and future expansion into video, audio, and multimodal content analysis."
    },
    {
      title: "Explainable AI & Model Reliability",
      description:
        "Improve Grad-CAM visualizations, prediction calibration, uncertainty estimation, and model evaluation to strengthen interpretability, generalization, and detection reliability."
    }
  ],

  vision:
    "Develop an intelligent and interpretable media analysis platform that helps users critically evaluate digital content. By combining natural language processing, deep learning, computer vision, multimodal intelligence, and explainable AI, FakeNewsAI aims to support responsible misinformation detection and digital media integrity. Its long-term vision is to evolve from pattern-based classification toward evidence-grounded media verification with transparent predictions and reliable model evaluation.",

  stack: [
    "Python",
    "TensorFlow",
    "Keras",
    "NLP",
    "Deep Learning",
    "EfficientNetB0",
    "OpenCV",
    "Pandas",
    "NumPy",
    "Grad-CAM",
    "Flask"
  ],

  github: null,
  liveDemo: null,

  highlights: [
    "Dual-Module Text and AI-Generated Image Detection",
    "Natural Language Processing and Neural Text Classification",
    "EfficientNetB0 CNN and ImageNet Transfer Learning",
    "Hybrid Machine Learning and Rule-Based Scoring",
    "Explainable AI through Grad-CAM Heatmaps",
    "End-to-End Flask-Based AI Model Integration",
    "Model Evaluation, Debugging and Generalization Analysis"
  ]
},


  {
    id: "daikibo-telemetry",
    name: "Daikibo Telemetry Data Visualization",
    category: "Data Analytics",
    badge: "Analytics / BI",
    status: "Completed",
    context: "Industrial IoT Operations & Telemetry Case Study",
    description: "Interactive operational business intelligence dashboard visualizing high-frequency telemetry outputs across multi-facility manufacturing plants to surface maintenance anomalies.",
    problem: "Operators lacked high-level visibility over distributed factory machine telemetry, delaying maintenance responses when readings exceeded safe operational thresholds.",
    solution: "Synthesized raw machine event streams into intuitive Tableau views displaying real-time temperature, pressure variance, and factory uptime metrics.",
    contribution: "Cleaned and aggregated sensor telemetry logs, formulated custom calculated fields, and built drill-down parameter views for plant engineers.",
    stack: ["Tableau", "Data Analysis", "Data Visualization", "Microsoft Excel"],
    github: "https://github.com/s0urabh0703",
    liveDemo: null,
    highlights: ["Executive summary KPIs", "Telemetry anomaly indicators", "Drill-down sensor telemetry views"]
  }
];



export const experienceData = [
  {
    id: "sih",
    role: "Smart India Hackathon (SIH)",
    placeholder: true
  },

  {
    id: "cyfuture-healthcare",
    role: "Cyfuture Hackathon 2025",
    organization: "Cyfuture",
    type: "AI & Healthcare Innovation",
    period: "2025",
    badge: "AI Healthcare",
    status: "Working Prototype",

    projectName: "AI-Powered Healthcare Assistant",

    description:
  "Developed a fully functional AI-powered healthcare application integrating symptom assessment, predictive patient risk analysis, automated clinical documentation, and generative AI-powered medicine information.",
    problem:
      "Healthcare systems face challenges such as limited access to preliminary symptom assessment, difficulty identifying patients at risk, and time-consuming manual clinical documentation. The objective was to leverage artificial intelligence and machine learning to improve healthcare accessibility, support clinical decision-making, and streamline medical workflows.",

    solution:
      "Developed an AI-powered healthcare assistant integrating machine learning, natural language processing, speech recognition, and generative AI. The prototype combines symptom analysis, predictive patient risk assessment, automated clinical documentation, and medicine information through a unified healthcare interface.",

    features: [
      {
        title: "AI Symptom Checker",
        description:
          "Analyzes user-reported symptoms to provide preliminary health guidance."
      },
      {
        title: "Predictive Patient Risk Model",
        description:
          "Uses machine learning to estimate patient risk and support early identification."
      },
      {
        title: "Automated Clinical Documentation",
        description:
          "Uses speech recognition and NLP to assist in generating structured clinical notes."
      },
      {
        title: "AI Medicine Information",
        description:
          "Integrates the Google Gemini API to generate information about medicine uses, potential side effects, and safety precautions."
      }
    ],

    architecture: [
      "Patient symptoms, clinical speech, or medicine queries",
      "Input processing through Flask backend",
      "Machine learning, NLP, or Gemini API processing",
      "Generation of AI-assisted results",
      "Presentation through the healthcare interface"
    ],

    contribution:
      "Contributed to developing and integrating the core healthcare modules, implemented the Gemini API-powered medicine information feature, worked on Flask backend integration, and assisted with debugging and improving user-facing results.",

    stack: [
      "Python",
      "Flask",
      "Machine Learning",
      "Predictive Analytics",
      "NLP",
      "Google Gemini API",
      "Speech Recognition",
      "HTML",
      "CSS",
      "JavaScript"
    ],

    outcome:
      "Developed an integrated healthcare prototype addressing multiple healthcare workflow challenges through AI-assisted solutions.",

    keyTakeaways: [
      "Integrated machine learning, NLP, and generative AI within a unified healthcare prototype.",
      "Developed a Gemini API-powered medicine information feature.",
      "Gained practical experience in AI module integration, backend development, and collaborative problem-solving."
    ]
  },

  {
    id: "bgi-sakhi",
    role: "BGI Indore Hackathon 2026",
    organization: "BGI Indore",
    type: "AI & Social Impact Hackathon",
    period: "2026",
    badge: "Problem Statement: IT3P2",
    status: "Deployed",

    projectName: "Sakhi — AI-Powered Safe Navigation System",

    teamName: "Debuggers",
    teamId: "2479",
    problemId: "IT3P2",

    description:
    "Developed and deployed Sakhi, an AI-powered safety-first navigation platform designed to help women and vulnerable groups make more informed travel decisions through safety-aware route recommendations.",

    problem:
      "Intelligent Safe-Route Navigation System for Women & Vulnerable Groups (IT3P2). Develop an intelligent navigation system that recommends safer routes by analyzing crime data, lighting conditions, crowd density, and crowdsourced safety reports. The system should support dynamic risk assessment, proactive alerts, route optimization, and emergency assistance.",

    solution:
   "Developed and deployed Sakhi, an intelligent navigation platform that prioritizes user safety alongside distance and travel time. The solution is designed around geospatial risk assessment, AI-based threat intelligence, and safety-aware route optimization.",
    features: [
      {
        title: "AI-Based Threat Extraction",
        description:
          "Proposed use of large language models to extract structured safety information from unstructured threat reports."
      },
      {
        title: "Dynamic Safety Index",
        description:
          "Evaluates route safety on a scale of 1–10 using available risk indicators."
      },
      {
        title: "Risk-Adjusted Route Optimization",
        description:
          "Uses a proposed weighted Dijkstra algorithm through NetworkX to prioritize safer routes."
      },
      {
        title: "Geospatial Safety Heatmaps",
        description:
          "Visualizes high-risk areas and comparatively safer urban zones."
      },
      {
        title: "Crowdsourced Incident Reporting",
        description:
          "Allows users to report potential hazards, isolated areas, and broken streetlights."
      },
      {
        title: "Proactive Safety Alerts",
        description:
          "Designed to notify users when their journey enters a reported high-risk zone."
      },
      {
        title: "SOS & Live Location Sharing",
        description:
          "Proposed emergency assistance through trusted-contact alerts and live location sharing."
      },
      {
        title: "Offline Safety Support",
        description:
          "Proposed pre-downloaded safety maps and risk heatmaps for temporary network interruptions."
      }
    ],

    architecture: [
      "Crime data, environmental indicators, and crowdsourced safety reports",
      "LLM-based threat extraction and structured risk information",
      "Geospatial risk assessment and Safety Index calculation",
      "Risk-adjusted Dijkstra route optimization",
      "Safety-aware navigation, heatmaps, alerts, and emergency support"
    ],

    contribution: "",

    stack: [
      "Python",
      "Flask",
      "NetworkX",
      "Dijkstra Algorithm",
      "LLM / NLP",
      "PostgreSQL",
      "PostGIS",
      "Mapbox GL JS / Leaflet",
      "GPS & Location APIs"
    ],

    stackLabel: "Proposed Technology Stack",

    outcome:
      "Prepared and submitted a six-slide technical proposal covering the solution overview, technical architecture, technology stack, feasibility, challenges, and expected social impact.",

    keyTakeaways: [
      "Explored geospatial analytics and risk-aware navigation for real-world safety challenges.",
      "Designed a proposed architecture combining LLM-based threat extraction with graph-based route optimization.",
      "Collaborated on technical planning, feasibility analysis, and idea presentation."
    ]
  },
];

export const certificationsData = [
  {
    id: "google-cloud-data-analytics",

    name: "Google Cloud Data Analytics Virtual Internship",

    issuer: "EduSkills, AICTE",
    partner: "Google Cloud",

    date: "April – June 2025",

    shortSkills:
      "Cloud Data Analytics, BigQuery, SQL, Data Visualization",

    summary:
      "Successfully completed a 10-week Data Analytics Virtual Internship organized by AICTE and EduSkills, with curriculum provided by Google Cloud. Developed knowledge of cloud-based analytical workflows, SQL querying, data processing, and data visualization. Completed the internship with Grade A (Very Good).",

    keyOutcomes: [
      "Completed a structured 10-week virtual internship in cloud-based data analytics.",
      "Developed knowledge of Google BigQuery and cloud-based analytical workflows.",
      "Explored SQL-based data querying, filtering, aggregation, and analysis.",
      "Strengthened understanding of cloud data warehousing and data processing.",
      "Developed knowledge of data visualization and analytical reporting.",
      "Successfully achieved Grade A (Very Good)."
    ],

    tools: [
      "Google Cloud Platform",
      "Google BigQuery",
      "SQL",
      "Cloud Data Analytics",
      "Data Warehousing",
      "Data Visualization",
      "Data Analysis"
    ],

    link: "https://drive.google.com/file/d/1WxY0FA9zz1Bg4PSbd9NIcNK1mCZL5EJ8/view?usp=drive_link"
  },

  {
    id: "altair-data-science",

    name: "Altair Data Science Master Virtual Internship",

    issuer: "EduSkills, AICTE",
    partner: "Altair",

    date: "July – September 2025",

    shortSkills:
      "Data Science, Machine Learning, Python, Predictive Analytics",

    summary:
      "Successfully completed a 10-week Data Science Master Virtual Internship organized by AICTE and EduSkills, supported by Altair. Strengthened knowledge of data science methodologies, machine learning, data preprocessing, exploratory data analysis, and analytical modeling. Achieved Grade O (Outstanding), the highest internship grade.",

    keyOutcomes: [
      "Completed a structured 10-week Data Science Master Virtual Internship.",
      "Developed understanding of end-to-end data science workflows.",
      "Strengthened knowledge of data cleaning, preprocessing, and exploratory data analysis.",
      "Explored machine learning algorithms and predictive analytical techniques.",
      "Developed understanding of model evaluation and data visualization.",
      "Successfully achieved Grade O (Outstanding)."
    ],

    tools: [
      "Python",
      "Data Science",
      "Machine Learning",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Predictive Analytics",
      "Data Visualization",
      "Model Evaluation"
    ],

    link: "https://drive.google.com/file/d/1jhSjs1UwQkbl6tOrLYzuBl-Bp5eVUKxs/view?usp=drive_link"
  },

  {
    id: "oracle-data-science",

    name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",

    issuer: "Oracle University",
    partner: "Oracle",

    date: "October 2025",

    shortSkills:
      "Cloud Data Science, OCI, Machine Learning, Cloud Computing",

    summary:
      "Earned the Oracle Cloud Infrastructure 2025 Certified Data Science Professional credential from Oracle University. The professional certification demonstrates knowledge of cloud-based data science, machine learning workflows, and the Oracle Cloud Infrastructure ecosystem. Issued on October 29, 2025, and valid until October 29, 2027.",

    keyOutcomes: [
      "Earned the Oracle Certified Professional (OCP) credential.",
      "Demonstrated knowledge of the Oracle Cloud Infrastructure Data Science ecosystem.",
      "Strengthened understanding of cloud-based machine learning workflows.",
      "Developed knowledge of cloud computing and data science infrastructure.",
      "Certification issued on October 29, 2025.",
      "Professional credential valid until October 29, 2027."
    ],

    tools: [
      "Oracle Cloud Infrastructure",
      "OCI Data Science",
      "Cloud Computing",
      "Machine Learning",
      "Data Science Workflows",
      "Cloud-Based Analytics"
    ],

    link: "https://drive.google.com/file/d/1t7Cgw4wnZrDdZ20_DFAB-wloLZ8AgKTR/view?usp=drive_link"
  },

  {
    id: "gfg-data-analytics",

    name: "Data Analytics – Skill Up",

    issuer: "GeeksforGeeks",
    partner: "GeeksforGeeks",

    date: "Completed",

    shortSkills:
      "Data Analytics, Python, SQL, Excel, Power BI, Tableau",

    summary:
      "Successfully completed the Data Analytics – Skill Up training program under the GeeksforGeeks Nation Skill Up initiative. Strengthened analytical knowledge across Python, SQL, Microsoft Excel, Power BI, and Tableau, with a focus on data preparation, exploratory analysis, business intelligence, and data visualization.",

    keyOutcomes: [
      "Strengthened knowledge of data analysis using Python and SQL.",
      "Developed understanding of data cleaning and preprocessing techniques.",
      "Explored spreadsheet-based analysis using Microsoft Excel.",
      "Strengthened knowledge of exploratory data analysis and visualization.",
      "Explored business intelligence and dashboard development using Power BI and Tableau.",
      "Successfully completed the GeeksforGeeks Nation Skill Up training program."
    ],

    tools: [
      "Python",
      "SQL",
      "Microsoft Excel",
      "Power BI",
      "Tableau",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Business Intelligence",
      "Dashboard Development"
    ],

    link: "https://drive.google.com/file/d/1aUv0OD-3jdgOqhtktNvD3NZVhhKhNKz6/view?usp=drive_link"
  }
];


export const currentlyExploring = [
  "Agentic AI & AI Agents",
  "Generative AI & LLMs",
  "RAG & LLM Applications",
  "Machine Learning & Predictive Analytics",
  "Advanced SQL & Data Analysis", 
  "Power BI & Data Visualization",
  "BigQuery & Microsoft Fabric",
  "AI-Powered Data Workflows"
];
