# Mini Projet DevOps

A static website project with Docker containerization and GitLab CI/CD pipeline automation.

## 📋 Project Overview

This project demonstrates a complete DevOps workflow including:
- Docker containerization with Nginx
- Automated CI/CD pipeline with GitLab
- Health checks and monitoring
- Registry push and deployment

## 🚀 Quick Start

### Prerequisites

- Docker Desktop installed and running
- Git
- GitLab account

### Build Locally

```powershell
docker build -t mini-projet-devops:test .
```

### Run Container

```powershell
docker run -d -p 8080:80 --name test-container mini-projet-devops:test
```

Access the site: `http://localhost:8080`

### Check Health Status

```powershell
docker ps
```

Look for `(healthy)` status.

## 📦 Docker Image

**Base Image:** `nginx:1.25-alpine`

**Features:**
- Lightweight Alpine Linux base
- Nginx web server
- Health check every 30 seconds
- Minimal image size

## 🔧 Configuration

### Dockerfile

- Copies static files to `/usr/share/nginx/html`
- Exposes port 80
- Includes HEALTHCHECK with 5s start period

### .dockerignore

Excludes unnecessary files:
- `.git`
- `.gitlab-ci.yml`
- `Dockerfile`
- `node_modules`

## 🔄 CI/CD Pipeline

GitLab CI/CD stages:

1. **Build** - Builds Docker image
2. **Test** - Validates static site
3. **Deploy** - Pushes to GitLab Registry

Pipeline runs automatically on commits to `main` branch.

## 📤 Push to Registry

```powershell
docker tag mini-projet-devops:test registry.gitlab.com/abdelnourmfk/mini-projet-devops:latest
docker push registry.gitlab.com/abdelnourmfk/mini-projet-devops:latest
```

## 🧪 Testing

```powershell
# Build image
docker build -t mini-projet-devops:test .

# Run container
docker run -d -p 8080:80 --name test-container mini-projet-devops:test

# Test HTTP request
Invoke-WebRequest http://localhost:8080

# View logs
docker logs test-container

# Cleanup
docker stop test-container
docker rm test-container
```

## 📁 Project Structure

```
mini-projet-devops/
├── Dockerfile
├── .dockerignore
├── .gitlab-ci.yml
├── index.html
├── styles.css
└── README.md
```

## ✅ Health Check

Container includes automated health check:
- **Interval:** 30 seconds
- **Timeout:** 10 seconds
- **Start period:** 5 seconds
- **Retries:** 3

## 📝 Requirements

- Static HTML/CSS files
- Docker installed
- GitLab repository access
- Deploy token with `read_registry` and `write_registry` scopes

## 🔐 GitLab Deploy Token

Create deploy token for registry access:
1. Go to Settings → Repository → Deploy tokens
2. Name: `docker-registry-push`
3. Scopes: `read_registry`, `write_registry`
4. Use token for Docker authentication

## 📚 Resources

- [Docker Documentation](https://docs.docker.com/)
- [GitLab CI/CD](https://docs.gitlab.com/ee/ci/)
- [Nginx Documentation](https://nginx.org/en/)

## 👤 Author

Abdelnour MOUFFOK

## 📅 Created

December 1, 2025