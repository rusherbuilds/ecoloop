FROM node:22-alpine AS frontend-build
WORKDIR /frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM python:3.12-slim
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    ECOLOOP_DATA=/data \
    ECOLOOP_DEMO_MODE=1 \
    ECOLOOP_ISOLATED_DEMO=1 \
    PORT=8000
WORKDIR /app
COPY requirements.txt ./
RUN python -m pip install --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt \
    && useradd --create-home --uid 10001 nexus \
    && mkdir -p /data \
    && chown nexus:nexus /data
COPY --chown=nexus:nexus . /app
COPY --from=frontend-build --chown=nexus:nexus /frontend/dist /app/frontend/dist
USER nexus
EXPOSE 8000
CMD ["python", "start.py", "--host", "0.0.0.0"]
