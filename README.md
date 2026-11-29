# ClearBid NJ — SIPPRI
### Pre-Auction Property Intelligence System

[![Frontend](https://img.shields.io/badge/Frontend-React%2018-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel%20%2B%20Render-000000?logo=vercel&logoColor=white)](https://vercel.com/)

**A real estate analysis platform designed to support the evaluation of judicial and tax auction properties in New Jersey, United States.**

[Live application](https://capstone-project-ruddy-gamma.vercel.app/) · [API / Swagger](https://clearbid-backend-1s56.onrender.com/docs) · [Repository](https://github.com/Alphareone/CapstoneProject) · [Versión en español](README_ES.md)

---

## 1. Overview

**ClearBid NJ** is a web platform that centralizes legal, financial, physical, and geographic information about properties involved in real estate auction processes. Its goal is to support pre-bid due diligence through risk indicators, financial metrics, and property exploration tools.

The project is developed as part of the **Computer Science Engineering Capstone Project at Duoc UC**, in collaboration with the client **ClearBid NJ**. The pilot scope focuses on properties in **Mercer County, New Jersey, USA**.

The solution follows a decoupled client-server architecture: a React and TypeScript web application consumes a REST API built with FastAPI, which connects to a PostgreSQL database.

## 2. Problem and value proposition

Real estate auctions in the United States—including *Sheriff Sales*, *Tax Liens*, *Tax Deeds*, and *Bank-Owned / REO* properties—may involve records distributed across multiple sources. Before placing a bid, investors need to review factors such as liens, title status, occupancy, physical condition, After Repair Value (ARV), and potential return on investment.

ClearBid NJ organizes this information to provide:

- **Risk assessment:** a visual traffic-light classification supported by traceable rules.
- **Financial analysis:** estimated ROI, potential net profit, and maximum bid.
- **Opportunity discovery:** search and combined filters across table, card, and map views.
- **Executive dossier:** PDF reports to review and share property information.

> **Disclaimer:** platform indicators and estimates are decision-support tools. They do not replace independent verification or professional legal, financial, and property due diligence.

## 3. Main features

### 3.1. Legal and documentary risk engine

The system evaluates available property records using deterministic rules and displays the outcome through a traffic-light indicator:

| Status | Indicator | Meaning |
|---|---|---|
| `LOW / CLEAR` | 🟢 Green | No critical alerts are identified in the evaluated records. |
| `MODERATE` | 🟡 Yellow | Warnings, active occupancy, or partial information require further review. |
| `HIGH` | 🔴 Red | Critical risk indicators are identified, such as surviving liens or significant title defects. |
| `Not assessed` | ⚪ Pending | Available information is insufficient to provide an adequate assessment. |

Each assessment can be broken down into traceable rules with `pass`, `fail`, or `unknown` outcomes and `info`, `warning`, or `critical` severity levels.

### 3.2. Financial analysis and pre-bid predictor

The platform presents metrics to support the financial evaluation of an opportunity:

- Opening Price.
- Estimated After Repair Value (ARV).
- Estimated repair costs.
- Recorded debt and liens (*Total Liens*), together with their verification status.
- Estimated post-repair ROI and potential net profit.
- **ClearBid AI Predictor:** a feasibility score from 0 to 100, a confidence indicator based on dossier completeness, and an indicative recommendation.
- **AI Optimal Max Bid:** a maximum-bid estimate adjusted according to legal risk and rehabilitation costs.

### 3.3. Property catalog and exploration

The application provides three synchronized views:

- **Table:** property listing, column sorting, and multi-selection.
- **Cards:** visual property summaries and available photographic previews.
- **Interactive map:** geolocation through Leaflet, with markers associated with traffic-light risk status.

Filters support exploration by address, city, ZIP code, county, risk status, auction type, property type, and ROI thresholds.

### 3.4. Tracking and productivity tools

- Save properties to a favorites list (*Saved*).
- Create custom search segments.
- Export results to CSV.
- Use the coverage-area alerts center.

### 3.5. PDF executive dossier

The application can generate a downloadable report in the browser using `jsPDF`. The document brings together financial information, legal status, physical characteristics, predictor assessment, and relevant notices. The platform also includes an option to email the report to the registered user.

### 3.6. Security, localization, and accessibility

- User registration and login with protected passwords.
- JWT-based authentication.
- Two-factor authentication (2FA) using a six-digit code sent by email.
- Google OAuth sign-in.
- Interface localized into Spanish, English, German, and Chinese using `i18next`.
- Responsive layouts for desktop, tablet, and mobile.
- Light/dark themes and font-scale options.

## 4. System architecture and technology stack

ClearBid NJ uses a decoupled architecture in which the frontend communicates with the backend through a REST API over HTTPS.

| Layer | Technologies | Deployment |
|---|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query, Zustand, React Router (`HashRouter`), i18next, Leaflet, and jsPDF | Vercel |
| Backend | Python 3.11+, FastAPI, SQLAlchemy, Pydantic, Passlib/Bcrypt, Python-JOSE, SMTP | Render |
| Database | PostgreSQL, with a relational model for users, properties, financial data, risk rules, and alerts | Render Managed PostgreSQL |

### Key technical decisions

- **Separation of concerns:** the interface, API, and persistence layers have distinct responsibilities.
- **Versioned API:** backend resources are organized under `/api/v1/`.
- **Production routing:** the frontend uses `HashRouter` and rewrite rules configured in `vercel.json`.
- **Traceable rules:** risk assessments are presented through identifiable criteria rather than an unexplained result.

## 5. Repository structure

```text
CapstoneProject/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/              # Versioned API endpoints
│   │   ├── core/                # Configuration, security, and DB connection
│   │   ├── models/              # SQLAlchemy models
│   │   ├── schemas/             # Pydantic schemas and validation
│   │   ├── services/            # Business logic and services
│   │   └── main.py              # FastAPI entry point
│   └── requirements.txt
│
├── web/
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # UI components
│   │   ├── hooks/               # Query and mutation hooks
│   │   ├── i18n/                # Localization setup and translations
│   │   ├── lib/                 # API client and utilities
│   │   ├── pages/               # Application views
│   │   ├── store/               # Global state with Zustand
│   │   └── types/               # TypeScript types and API contracts
│   ├── index.html
│   ├── package.json
│   └── vercel.json
│
└── README_ES.md                 # Spanish documentation
```

> This tree summarizes the main folders and files described for the project. Additional configuration files and assets may be present.

## 6. Live deployment

| Service | URL |
|---|---|
| Web application | [capstone-project-ruddy-gamma.vercel.app](https://capstone-project-ruddy-gamma.vercel.app/) |
| REST API and Swagger documentation | [clearbid-backend-1s56.onrender.com/docs](https://clearbid-backend-1s56.onrender.com/docs) |

## 7. Local installation and setup

### Prerequisites

- [Node.js](https://nodejs.org/) `18+` and npm.
- [Python](https://www.python.org/) `3.11+`.
- A local or remote PostgreSQL instance.
- Git.

### 7.1. Clone the repository

```bash
git clone https://github.com/Alphareone/CapstoneProject.git
cd CapstoneProject
```

### 7.2. Set up the backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# Linux / macOS
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `backend/.env` and fill in the values for your environment:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/clearbid_nj
SECRET_KEY=replace_with_a_secure_secret
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=http://localhost:5173
```

> Confirm the required variable names against the backend configuration. Never commit real secrets, passwords, tokens, or credentials.

Start the API from the `backend/` directory:

```bash
uvicorn app.main:app --reload --port 8000
```

Local endpoints:

- API: `http://localhost:8000`
- Swagger UI: `http://localhost:8000/docs`

### 7.3. Set up the frontend

In a separate terminal, from the repository root:

```bash
cd web
npm install
```

Create `web/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Local application: `http://localhost:5173`

## 8. API and authentication

The API organizes its resources under the `/api/v1/` prefix. The project documentation identifies the following operations:

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/v1/auth/register` | User registration. |
| `POST` | `/api/v1/auth/login` | Initial credential validation and 2FA challenge initiation. |
| `POST` | `/api/v1/auth/2fa/verify` | Second-factor code verification. |
| `GET` | `/api/v1/properties` | Property catalog query. |
| `GET` | `/api/v1/properties/{id}/risk` | Retrieve a property's risk assessment. |

The deployed Swagger documentation is the reference for reviewing the API contracts and operations currently available.

### Authentication flow

```text
Registration / Login
        │
        ▼
Credential validation
        │
        ▼
2FA code generation and delivery
        │
        ▼
Code verification
        │
        ▼
Session / access token issuance
```

## 9. Current scope and future development

The documented version prioritizes the property evaluation workflow for investor users. The following areas have been identified for future development:

1. **Web administration console:** an interface for auction data imports, lien review, and rule configuration, with differentiated user roles.
2. **Public portal integrations:** automated ingestion of auction listings and records published by New Jersey counties.
3. **Geographic expansion:** extending the Mercer County pilot to other New Jersey counties, including Essex, Hudson, Bergen, and Middlesex.

## 10. Team and academic context

**Team 2 — Capstone Project**

| Team member | Main responsibility | Contact |
|---|---|---|
| Felipe Calderón Oliva | Database and data engine | `fel.calderono@duocuc.cl` |
| Alfredo Benjamín Castro Alarcón | Backend and security | `alf.castro@duocuc.cl` |
| Cristopher Leonardo Hernández Calderón | Frontend and web interface | `cr.hernandezc@duocuc.cl` |
| Matías Enrique Tirado Jeldes | DevOps, QA, and asynchronous services | `ma.tirado@duocuc.cl` |

- **Institution:** Duoc UC — School of Informatics and Telecommunications, Viña del Mar Campus.
- **Program:** Computer Science Engineering.
- **Project:** Capstone / Degree Project.
- **Client:** ClearBid NJ.
- **Pilot area:** Mercer County, New Jersey, United States.

## 11. Sources and references

- [Mercer County Sheriff's Office — Sheriff's Foreclosure Sales](https://www.mercercounty.org/government/sheriff-/informational/sheriff-s-foreclosure-sale)
- [Mercer County Clerk — RecordsNG Search](https://records.mercercounty.org/RecordsNG_Search/)
- [Project repository](https://github.com/Alphareone/CapstoneProject)
- [Project testing repository](https://github.com/Alphareone/Pruebas_Proyecto_ClearBidNJ)

---

<p align="center">
  <strong>ClearBid NJ</strong><br>
  Intelligence and analysis for real estate pre-auction decisions.
</p>
