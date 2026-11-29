# ClearBid NJ — SIPPRI
### Sistema de Inteligencia Pre-Puja para Remates Inmobiliarios

[![Frontend](https://img.shields.io/badge/Frontend-React%2018-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel%20%2B%20Render-000000?logo=vercel&logoColor=white)](https://vercel.com/)

**Plataforma de análisis inmobiliario para apoyar la evaluación de propiedades en subastas judiciales y fiscales de Nueva Jersey, Estados Unidos.**

[Aplicación en producción](https://capstone-project-ruddy-gamma.vercel.app/) · [API / Swagger](https://clearbid-backend-1s56.onrender.com/docs) · [Repositorio](https://github.com/Alphareone/CapstoneProject) · [English version](README.md)

---

## 1. Descripción general

**ClearBid NJ** es una plataforma web que centraliza información legal, financiera, física y geográfica de propiedades que participan en procesos de subasta inmobiliaria. Su objetivo es facilitar la evaluación previa a la puja (*pre-bid due diligence*) mediante indicadores de riesgo, métricas financieras y herramientas de exploración.

El proyecto se desarrolla como parte del **Proyecto Capstone de Ingeniería en Informática de Duoc UC**, en colaboración con el cliente **ClearBid NJ**. El piloto considera propiedades de **Mercer County, New Jersey, EE. UU.**

La solución utiliza una arquitectura cliente-servidor desacoplada: una aplicación web construida con React y TypeScript consume una API REST desarrollada con FastAPI, que se conecta a una base de datos PostgreSQL.

## 2. Problema y propuesta de valor

Las subastas inmobiliarias en Estados Unidos —entre ellas *Sheriff Sales*, *Tax Liens*, *Tax Deeds* y propiedades *Bank-Owned / REO*— pueden involucrar antecedentes distribuidos en distintas fuentes. Antes de realizar una oferta, el inversionista necesita revisar variables como gravámenes, situación del título, ocupación, estado físico, valor posterior a reparaciones (*After Repair Value*, ARV) y retorno potencial.

ClearBid NJ reúne y organiza estos antecedentes para ofrecer:

- **Evaluación de riesgo:** clasificación visual mediante un semáforo y reglas trazables.
- **Análisis financiero:** estimaciones de ROI, utilidad potencial y puja máxima.
- **Exploración de oportunidades:** búsqueda y filtros combinados en tabla, tarjetas y mapa.
- **Dossier ejecutivo:** generación de reportes PDF para revisar y compartir información de una propiedad.

> **Nota:** los indicadores y estimaciones de la plataforma son herramientas de apoyo para el análisis. No reemplazan la revisión documental, legal, financiera ni la verificación independiente de los antecedentes de cada inmueble.

## 3. Funcionalidades principales

### 3.1. Motor de riesgo legal y documental

El sistema evalúa los antecedentes disponibles mediante reglas deterministas y presenta el resultado con un semáforo:

| Estado | Indicador | Interpretación |
|---|---|---|
| `LOW / CLEAR` | 🟢 Verde | No se identifican alertas críticas en los antecedentes evaluados. |
| `MODERATE` | 🟡 Amarillo | Existen advertencias, ocupación activa o información parcial que requiere revisión. |
| `HIGH` | 🔴 Rojo | Se identifican indicadores de riesgo crítico, como gravámenes sobrevivientes o defectos relevantes de título. |
| `Not assessed` | ⚪ Pendiente | La información disponible no permite emitir una evaluación suficiente. |

Cada evaluación puede desglosarse mediante reglas con resultados `pass`, `fail` o `unknown`, y niveles de severidad `info`, `warning` o `critical`.

### 3.2. Análisis financiero y predictor pre-puja

La plataforma presenta métricas destinadas a apoyar la evaluación económica de una oportunidad:

- Precio de apertura (*Opening Price*).
- Valor estimado posterior a reparaciones (*ARV*).
- Costos estimados de reparación.
- Deuda y gravámenes registrados (*Total Liens*), junto con su estado de verificación.
- ROI estimado después de reparaciones y utilidad potencial neta.
- **ClearBid AI Predictor:** puntaje de viabilidad de 0 a 100, confianza asociada a la completitud del expediente y una recomendación orientativa.
- **AI Optimal Max Bid:** estimación de puja máxima ajustada según el riesgo y los costos de rehabilitación.

### 3.3. Catálogo y exploración de propiedades

La aplicación ofrece tres vistas sincronizadas:

- **Tabla:** listado, ordenamiento por columnas y selección múltiple.
- **Tarjetas:** resumen visual de las propiedades y vista previa fotográfica disponible.
- **Mapa interactivo:** geolocalización mediante Leaflet, con marcadores asociados al estado del semáforo.

Los filtros permiten explorar por dirección, ciudad, ZIP, condado, estado de riesgo, tipo de subasta, tipo de propiedad y umbrales de ROI.

### 3.4. Herramientas de seguimiento y productividad

- Guardado de propiedades favoritas (*Saved*).
- Segmentos de búsqueda personalizados.
- Exportación de resultados a CSV.
- Centro de alertas por zona de cobertura.

### 3.5. Dossier ejecutivo PDF

La aplicación permite generar un reporte descargable desde el navegador mediante `jsPDF`. El documento reúne información financiera, estado legal, características físicas, evaluación del predictor y avisos relevantes. También contempla el envío del reporte al correo registrado.

### 3.6. Seguridad, idiomas y accesibilidad

- Registro e inicio de sesión con contraseñas protegidas.
- Autenticación basada en JWT.
- Verificación en dos pasos (2FA) mediante código de seis dígitos enviado por correo.
- Inicio de sesión con Google OAuth.
- Interfaz localizada en español, inglés, alemán y chino mediante `i18next`.
- Diseño adaptable a escritorio, tablet y móvil.
- Tema claro/oscuro y opciones de escala tipográfica.

## 4. Arquitectura y tecnologías

ClearBid NJ utiliza una arquitectura desacoplada en la que el frontend consume los servicios del backend mediante una API REST sobre HTTPS.

| Capa | Tecnologías | Despliegue |
|---|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query, Zustand, React Router (`HashRouter`), i18next, Leaflet y jsPDF | Vercel |
| Backend | Python 3.11+, FastAPI, SQLAlchemy, Pydantic, Passlib/Bcrypt, Python-JOSE, SMTP | Render |
| Base de datos | PostgreSQL, con modelo relacional para usuarios, propiedades, finanzas, reglas de riesgo y alertas | Render Managed PostgreSQL |

### Decisiones técnicas destacadas

- **Separación de responsabilidades:** interfaz, API y persistencia se mantienen en capas diferenciadas.
- **API versionada:** los recursos del backend se organizan bajo `/api/v1/`.
- **Enrutamiento en producción:** el frontend utiliza `HashRouter` y reglas de reescritura configuradas en `vercel.json`.
- **Reglas trazables:** la evaluación de riesgo se presenta mediante criterios identificables, en lugar de entregar únicamente un resultado sin explicación.

## 5. Estructura del repositorio

```text
CapstoneProject/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/              # Endpoints versionados
│   │   ├── core/                # Configuración, seguridad y conexión a DB
│   │   ├── models/              # Modelos SQLAlchemy
│   │   ├── schemas/             # Esquemas y validaciones Pydantic
│   │   ├── services/            # Lógica de negocio y servicios
│   │   └── main.py              # Punto de entrada de FastAPI
│   └── requirements.txt
│
├── web/
│   ├── public/                  # Recursos estáticos
│   ├── src/
│   │   ├── components/          # Componentes de interfaz
│   │   ├── hooks/               # Hooks de consultas y mutaciones
│   │   ├── i18n/                # Configuración y traducciones
│   │   ├── lib/                 # Cliente API y utilidades
│   │   ├── pages/               # Vistas de la aplicación
│   │   ├── store/               # Estado global con Zustand
│   │   └── types/               # Tipos y contratos TypeScript
│   ├── index.html
│   ├── package.json
│   └── vercel.json
│
└── README.md                    # Documentación en inglés
```

> La estructura anterior resume las carpetas y archivos principales descritos para el proyecto; pueden existir otros archivos de configuración y recursos.

## 6. Demo y servicios desplegados

| Servicio | Dirección |
|---|---|
| Aplicación web | [capstone-project-ruddy-gamma.vercel.app](https://capstone-project-ruddy-gamma.vercel.app/) |
| API REST y documentación Swagger | [clearbid-backend-1s56.onrender.com/docs](https://clearbid-backend-1s56.onrender.com/docs) |

## 7. Instalación y ejecución local

### Requisitos previos

- [Node.js](https://nodejs.org/) `18+` y npm.
- [Python](https://www.python.org/) `3.11+`.
- Una instancia de PostgreSQL local o remota.
- Git.

### 7.1. Clonar el repositorio

```bash
git clone https://github.com/Alphareone/CapstoneProject.git
cd CapstoneProject
```

### 7.2. Configurar el backend

```bash
cd backend
python -m venv .venv
```

Activar el entorno virtual:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# Linux / macOS
source .venv/bin/activate
```

Instalar dependencias:

```bash
pip install -r requirements.txt
```

Crear `backend/.env` y completar los valores de acuerdo con la configuración del entorno:

```env
DATABASE_URL=postgresql://usuario:password@localhost:5432/clearbid_nj
SECRET_KEY= reemplazar_por_una_clave_segura
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=http://localhost:5173
```

> Los nombres y valores requeridos deben contrastarse con la configuración del backend. No publiques claves, contraseñas, tokens ni credenciales reales en el repositorio.

Iniciar la API desde la carpeta `backend/`:

```bash
uvicorn app.main:app --reload --port 8000
```

Direcciones locales:

- API: `http://localhost:8000`
- Swagger UI: `http://localhost:8000/docs`

### 7.3. Configurar el frontend

En otra terminal, desde la raíz del repositorio:

```bash
cd web
npm install
```

Crear `web/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Aplicación local: `http://localhost:5173`

## 8. API y autenticación

La API organiza sus recursos bajo el prefijo `/api/v1/`. Entre las operaciones documentadas para el proyecto se encuentran:

| Método | Ruta | Propósito |
|---|---|---|
| `POST` | `/api/v1/auth/register` | Registro de usuario. |
| `POST` | `/api/v1/auth/login` | Validación inicial de credenciales e inicio del desafío 2FA. |
| `POST` | `/api/v1/auth/2fa/verify` | Verificación del código de segundo factor. |
| `GET` | `/api/v1/properties` | Consulta del catálogo de propiedades. |
| `GET` | `/api/v1/properties/{id}/risk` | Consulta de evaluación de riesgo de una propiedad. |

La documentación interactiva publicada en Swagger es la referencia para revisar los contratos y operaciones disponibles en el despliegue actual.

### Flujo general de autenticación

```text
Registro / Inicio de sesión
          │
          ▼
Validación de credenciales
          │
          ▼
Generación y envío del código 2FA
          │
          ▼
Verificación del código
          │
          ▼
Emisión de sesión / token de acceso
```

## 9. Alcance actual y evolución

La versión documentada prioriza el flujo de evaluación para el perfil de inversionista. Se identifican las siguientes líneas de evolución:

1. **Consola administrativa web:** interfaz para gestionar cargas de subastas, revisión de gravámenes y parametrización de reglas, con roles diferenciados.
2. **Integración con portales públicos:** automatización de la ingesta de listados y antecedentes publicados por los condados de Nueva Jersey.
3. **Expansión geográfica:** ampliación del piloto de Mercer County a otros condados de Nueva Jersey, como Essex, Hudson, Bergen y Middlesex.

## 10. Equipo y contexto académico

**Grupo 2 — Proyecto Capstone**

| Integrante | Responsabilidad principal | Contacto |
|---|---|---|
| Felipe Calderón Oliva | Base de datos y motor de datos | `fel.calderono@duocuc.cl` |
| Alfredo Benjamín Castro Alarcón | Backend y seguridad | `alf.castro@duocuc.cl` |
| Cristopher Leonardo Hernández Calderón | Frontend e interfaz web | `cr.hernandezc@duocuc.cl` |
| Matías Enrique Tirado Jeldes | DevOps, QA y servicios asíncronos | `ma.tirado@duocuc.cl` |

- **Institución:** Duoc UC — Escuela de Informática y Telecomunicaciones, sede Viña del Mar.
- **Carrera:** Ingeniería en Informática.
- **Proyecto:** Capstone / Proyecto de Título.
- **Cliente:** ClearBid NJ.
- **Ámbito piloto:** Mercer County, New Jersey, Estados Unidos.

## 11. Fuentes y referencias

- [Mercer County Sheriff's Office — Sheriff's Foreclosure Sales](https://www.mercercounty.org/government/sheriff-/informational/sheriff-s-foreclosure-sale)
- [Mercer County Clerk — RecordsNG Search](https://records.mercercounty.org/RecordsNG_Search/)
- [Repositorio del proyecto](https://github.com/Alphareone/CapstoneProject)
- [Repositorio de pruebas del proyecto](https://github.com/Alphareone/Pruebas_Proyecto_ClearBidNJ)

---

<p align="center">
  <strong>ClearBid NJ</strong><br>
  Inteligencia y análisis para decisiones inmobiliarias pre-puja.
</p>
