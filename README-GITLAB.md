# 🚀 GitLab CI/CD Pipeline para DevOps Portfolio

Este proyecto incluye un pipeline completo de GitLab CI/CD con las siguientes características:

## 📋 Stages del Pipeline

### 1. **BUILD** 🔨
- Construye la imagen Docker del portfolio
- Genera múltiples tags para versionamiento
- Sube las imágenes al GitLab Container Registry

### 2. **TEST** 🧪
- **lint**: Verifica la estructura del proyecto
- **test_build**: Ejecuta build de producción localmente
- **security_scan**: Escanea vulnerabilidades con Docker Scout

### 3. **DEPLOY** 🚀
- **staging**: Despliega automáticamente en `develop` branch
- **production**: Despliegue manual en `main` branch (requiere aprobación)

## 🎯 Flujo de Trabajo

```
┌─────────┐      ┌─────────┐      ┌─────────┐
│  BUILD  │ ───▶ │  TEST   │ ───▶ │  DEPLOY │
└─────────┘      └─────────┘      └─────────┘
     │                │                 │
     ▼                ▼                 ▼
   Docker         Lint + Build      Staging /
   Image          + Security        Production
```

## ⚙️ Configuración en GitLab

### 1. Habilitar Container Registry

En tu proyecto de GitLab, ve a:
**Settings → CI/CD → Container Registry**

### 2. Variables de Entorno

Ve a **Settings → CI/CD → Variables** y asegúrate de tener:

```bash
CI_REGISTRY         # Automático: registry.gitlab.com
CI_REGISTRY_USER    # Automático: gitlab-ci-token
CI_REGISTRY_PASSWORD # Automático: CI_JOB_TOKEN
```

### 3. Configurar Runners

Asegúrate de tener runners con el tag `docker` habilitado:

**Settings → CI/CD → Runners**

```yaml
tags:
  - docker
```

## 🔄 Uso del Pipeline

### Despliegue Automático a Staging

1. Hacer merge/push a la rama `develop`:
```bash
git checkout develop
git push origin develop
```

2. El pipeline ejecutará automáticamente:
   - ✅ Build
   - ✅ Tests
   - ✅ Deploy a staging (puerto 3001)

### Despliegue Manual a Producción

1. Hacer merge/push a la rama `main`:
```bash
git checkout main
git merge develop
git push origin main
```

2. En GitLab CI/CD, aprobar el job `deploy_production`
3. El deployment se ejecutará en el puerto 3000

## 📊 Monitoreo

### Ver Logs del Pipeline
```bash
# En GitLab
CI/CD → Pipelines → [click en tu pipeline]
```

### Ver Logs del Contenedor
```bash
# Staging
docker logs staging-portfolio

# Production
docker logs production-portfolio
```

### Estado de los Contenedores
```bash
docker ps | grep portfolio
```

## 🛠️ Comandos Útiles

### Ejecutar Pipeline Localmente (GitLab Runner)
```bash
gitlab-runner exec docker build
gitlab-runner exec docker lint
gitlab-runner exec docker deploy_production
```

### Limpiar Imágenes Antiguas
```bash
docker image prune -a -f
```

### Ver Imágenes en Registry
```bash
docker pull registry.gitlab.com/tu-usuario/tu-proyecto:latest
```

## 🔐 Seguridad

- ✅ Docker-in-Docker (DinD) para builds aislados
- ✅ Security scanning con Docker Scout
- ✅ Variables de entorno seguras
- ✅ Tags específicos por commit
- ✅ Deploy manual a producción

## 🌐 URLs del Entorno

- **Staging**: http://localhost:3001 (branch `develop`)
- **Production**: http://localhost:3000 (branch `main`)

## 📝 Artefactos del Pipeline

El pipeline genera:
- Imágenes Docker con tags versionadas
- Logs de build, test y deploy
- Reportes de seguridad (opcional)

## 🚨 Troubleshooting

### Pipeline falla en BUILD
```bash
# Verificar Docker está instalado
docker --version

# Verificar registry está habilitado
# Settings → CI/CD → Container Registry
```

### Pipeline falla en TEST
```bash
# Ejecutar tests localmente
npm install
npm run build
```

### Pipeline falla en DEPLOY
```bash
# Verificar puertos disponibles
netstat -an | grep 3000
netstat -an | grep 3001

# Detener contenedores existentes
docker stop production-portfolio staging-portfolio
docker rm production-portfolio staging-portfolio
```

## 📚 Recursos Adicionales

- [GitLab CI/CD Documentation](https://docs.gitlab.com/ee/ci/)
- [Docker-in-Docker Setup](https://docs.gitlab.com/ee/ci/docker/using_docker_build.html)
- [Container Registry](https://docs.gitlab.com/ee/user/packages/container_registry/)

---

🎉 **¡Tu portfolio DevOps está listo para CI/CD profesional!**

