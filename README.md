# DinDoZo — Frontend

> 🚧 Work in progress — backend complete, frontend under development.

Personal finance system frontend built with React and TypeScript, consuming the DinDoZo API.

---

## Tech Stack

- **React** — UI framework
- **TypeScript** — type safety
- **Vite** — build tool
- **Tailwind CSS** — styling
- **Axios** — HTTP client

---

## Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/PedroFranchi/dindozo-frontend.git
cd dindozo-frontend
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:8000
```

**4. Start the development server**
```bash
npm run dev
```

App will be available at `http://localhost:5173`

> Make sure the backend is running at `http://localhost:8000` before starting the frontend.

---

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8000` |

---

## Related

- [DinDoZo Backend](https://github.com/PedroFranchi/dindozo-backend.git)