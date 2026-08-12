# DevOps Task Tracker

A deliberately simple two-tier app used as the vehicle for an end-to-end DevOps
learning project: containerize → deploy to EKS → secure with least privilege →
automate with GitHub Actions, ArgoCD, and Jenkins → monitor.

## Stack

- **Backend**: FastAPI (Python), in-memory task store for now
- **Frontend**: React (Vite), served by nginx in production, proxies `/api` to the backend
- **Local orchestration**: Docker Compose

## Run it locally

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000/api/tasks
- Health check: http://localhost:8000/api/health

The frontend calls `/api/...` — Vite's dev server proxies that to the backend
on port 8000 (see `frontend/vite.config.js`); in the built container, nginx
does the same proxying (see `frontend/nginx.conf`).

## Run without Docker (for quick iteration)

Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Project roadmap

1. ✅ Local dev with Docker Compose
2. Push images to ECR manually
3. Provision EKS with Terraform
4. Deploy manually with kubectl/Helm
5. Lock down security (IRSA, Secrets Manager, NetworkPolicies)
6. CI with GitHub Actions
7. CD with ArgoCD
8. Monitoring (Prometheus/Grafana) + Jenkins for comparison
