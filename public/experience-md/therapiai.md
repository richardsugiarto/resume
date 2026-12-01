# AI Agent Engineering

> **Focus:** the platform's **backend engine** (agent runtime, workflow execution, tool/MCP integration, ML training engine) and **development of the AI agents** built on it. The frontend was owned by other team members; the few UI-side commits only supported backend fixes.

## The project

An **enterprise agentic-AI platform for the life-sciences industry**. Teams use it to build **AI agents** that assist with drug-development research, biologics analysis and regulated (GMP) document work. Users interact with an agent through a chat interface. Behind each agent is a **workflow** of AI, program and decision steps that calls **tools**: built-in ones such as document processing, knowledge search and a code sandbox, and external ones through the **Model Context Protocol (MCP)**, which connects public scientific databases and analysis services. Answers are grounded in tool results and come with citations or downloadable files.

**Technologies:**
- Backend: Python, FastAPI.
- Databases: PostgreSQL, MongoDB, Redis, a vector database.
- AI: LLM APIs and open-weight models, Model Context Protocol.
- Frontend: React + TypeScript.
- Delivery: Docker, Kubernetes, CI/CD.

![Platform architecture](/experience-md/therapiai/image2.png)

## Agents built and improved

**Drug Development Research Agent**
- Answers why a drug succeeded or failed, and explains its target, clinical-trial and safety evidence. Answers are structured, cited reports with confidence markers.
- Connected to about 60 MCP tools across a dozen public biomedical databases (e.g. ChEMBL, UniProt, Open Targets, ClinicalTrials.gov, openFDA, PubMed), with tools selected per question.
- *Contributions:* iterated on the agent's instructions to fix weak report sections, made citations link to their source records, and diagnosed failures in upstream data sources and the platform's answer-checking step.

**ADC (Antibody-Drug Conjugate) Search Agent**
- Answers questions about ADC drugs from a public ADC database: target, antibody, linker, payload, drug-to-antibody ratio and development status. Compares drugs in source-linked tables and never fills in missing data.
- *Contributions:* about 10 rounds of instruction changes guided by QA test cases. Previously failing cases now pass consistently, and a 15-case regression run had no failures. A new lookup tool returns a drug's full profile in one call, plus a disease-specific status filter, covered by 80+ unit tests.

**Biologics Analysis Agent**
- Runs protein-sequence analysis from a chat: codon optimization, post-translational modification sites, 3-D structure prediction, surface accessibility, epitope prediction and MHC binding. Returns result tables plus downloadable files.
- Long analysis jobs run in the background: the agent submits a job and the user asks for its result later.
- *Contributions:* designed and executed a production test plan from the defect log, fixed incorrect and incomplete agent replies, and reported backend issues to the service owners.

**GMP Document Change-Control Agent**
- A QA user uploads the old and new versions of a controlled document. The agent returns the new Word document with its change table and revision-history entry filled in, plus a bilingual (English / Traditional Chinese) summary.
- Built as a no-code workflow of about 30 steps: document comparison, parallel AI steps that write a justification for each change, and decision branches for different document layouts.
- *Contributions:* re-created a legacy tool's change-listing rules with exact output matches on every reference document, added a grouped-summary mode, extended support to PDF and non-standard documents, and built an automated stress-test harness with 350+ checks.

## Model training engine

The platform includes **no-code model training**: users upload a dataset, run experiments and compare models. A config-driven ML/deep-learning engine performs the training:
- Inputs: tabular data, 2-D/3-D images, or both together.
- Tasks: classification and regression.
- Tooling: PyTorch, scikit-learn, XGBoost, Optuna hyperparameter search, cross-validation, running in GPU containers.

*Contributions* (about 40 commits to the engine):
- **Regression:** added the regression model family and regression metrics (Spearman, R², MAE/Huber losses, label scaling).
- **Evaluation:** bootstrap confidence intervals for AUC, sensitivity and specificity; calibration analysis with Brier score; micro/macro per-class averaging; reproducible cross-validation folds.
- **Explainability:** per-feature SHAP explanations, plus an explainability fallback for deep networks.

## Platform engineering

40+ merged contributions to the core platform:
- **Tool integration:** MCP protocol-version compatibility; making knowledge-base tools available to agents; fixes to a scientific-database connector.
- **Agent runtime:** model-configuration and model-identity fixes for open-weight model serving; safer tool-call handling.
- **Chat and admin:** "edit and resend" now correctly replaces earlier conversation turns; agents can't be used before they're published; agent duplication and editor fixes.
- **Reliability:** detecting embedding-model changes in vector search; letting workflow trial runs use sample files; CI improvements.

## Skills

LLM agent design · ML model training & evaluation (PyTorch, scikit-learn, XGBoost, SHAP) · prompt engineering · MCP tool integration · workflow orchestration · LLM evaluation and test harnesses · Python / FastAPI · React / TypeScript · life-science data (drug, clinical-trial, protein and GMP documents)
