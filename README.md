# NeoGuard AI 🩺👶
> **An AI-Driven Decision Support System for Early-Onset Neonatal Sepsis Detection**

NeoGuard AI is a real-time, full-stack predictive screening platform designed to assist clinicians in Neonatal Intensive Care Units (NICUs). By consolidating fragmented bedside vitals, maternal risk factors, and laboratory findings, the system processes 19 core clinical parameters to evaluate sepsis risk within milliseconds. 

Rather than functioning as an opaque "black-box," NeoGuard leverages Explainable AI (XAI) to provide clear, human-verifiable diagnostic reasoning, bridging the gap between machine learning performance and clinical trust.

---

## 🚀 Key Features

* **Instant Bedside Screening:** Delivers rapid risk stratification ($<100\text{ms}$ inference latency) to optimize clinical decision-making during the critical "Golden Hour."
* **Explainable AI (XAI):** Dynamically generates **SHAP Waterfall Plots** for each inference payload, decomposing the mathematical weight behind every prediction so physicians can cross-verify the engine's rationale.
* **Fault-Tolerant Architecture:** Utilizes a **HistGradientBoosting** framework that natively handles missing clinical fields—mimicking real-world scenarios where some lab results are still pending.
* **Continuous System Auditing:** Implements **Evidently AI** telemetry nodes to track incoming feature distributions against baseline training metrics, actively alerting developers to concept or data drift.
* **Unified Digital Ecosystem:** Combines a type-safe, responsive **Next.js** frontend with a real-time **Firebase Cloud Firestore** database for seamless collaborative tracking across tablets and mobile devices in the ward.

---

## 🛠️ Tech Stack & Architecture
* **Frontend:** Next.js, TypeScript, Tailwind CSS, Vercel
* **Backend:** Python, FastAPI, Uvicorn, Render
* **Database:** Google Firebase Cloud Firestore
* **Machine Learning & MLOps:** Scikit-Learn, SHAP, Evidently AI, Pandas, NumPy


### Ecosystem Architecture
Next.js Client Application (Vercel)]
│
▼ (Secure HTTPS POST JSON)
[FastAPI Backend Engine (Render)] ◄────► [HistGradientBoosting Model Weights]
│
├─► [SHAP Explainer (XAI Attribution Analytics)]
└─► [Evidently AI (Automated Statistical Drift Monitor)]
│
▼ (Persistent Sync & Storage)
[Firebase Cloud Firestore Production Database]

---

## 📈 Performance & Clinical Validation

The underlying model was rigorously trained and validated using a clinical dataset containing over **20,000 historical records**, utilizing a structured subset reflecting realistic medical environments (including an approximate $10.25\%$ sepsis baseline prevalence rate).

* **ROC-AUC Score:** **0.91**, representing high diagnostic discrimination over legacy manual scoring rules (~0.73).
* **Overall Accuracy:** **91%** across validation testing sets.
* **Recall (Sensitivity):** Tuned deliberately to **83%** ($0.83$) to minimize False Negatives, ensuring that early-stage neonatal infections are prioritized for screening.

---

## 📦 Local Installation & Setup

### 1. Clone the Repositories
Because the ecosystem is modular, ensure you clone both your frontend and backend setups into separate directories:
```bash
git clone [https://github.com/AryanBabu2005/your-frontend-repo.git](https://github.com/AryanBabu2005/your-frontend-repo.git)
git clone [https://github.com/AryanBabu2005/your-backend-repo.git](https://github.com/AryanBabu2005/your-backend-repo.git)

cd your-backend-repo
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

cd your-frontend-repo
npm install
npm run dev
