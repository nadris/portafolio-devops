# DevOps Portfolio

Portfolio profesional desarrollado con Nuxt.js, destacando experiencia en Azure y OpenShift.

## 🚀 Características

- **Framework**: Nuxt.js 3 con Vue 3
- **UI Framework**: Bootstrap 5
- **Iconos**: Bootstrap Icons
- **Tipografía**: Google Fonts (Poppins)
- **Arquitectura**: Component-based con componentes reutilizables

## 📋 Secciones

1. **Hero Section**: Presentación principal con animaciones
2. **About**: Información personal y estadísticas
3. **Skills**: Habilidades técnicas en Azure, OpenShift y DevOps
4. **Experience**: Experiencia profesional detallada
5. **Contact**: Información de contacto

## 🛠️ Stack Tecnológico

### Plataformas Cloud
- **Microsoft Azure**: AKS, DevOps, Functions, ARM Templates, Key Vault
- **Red Hat OpenShift**: Cluster Management, CI/CD, Operators, Service Mesh

### Automatización
- Terraform
- Ansible
- Python & Bash
- PowerShell

### CI/CD
- Jenkins
- GitLab CI
- GitHub Actions
- Tekton

### Contenedores
- Docker
- Kubernetes
- Helm
- Podman

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

## 🎨 Estructura del Proyecto

```
mari/
├── components/          # Componentes Vue reutilizables
│   ├── AboutSection.vue
│   ├── ContactSection.vue
│   ├── ExperienceSection.vue
│   ├── HeroSection.vue
│   ├── SkillsSection.vue
│   ├── TheFooter.vue
│   └── TheNavbar.vue
├── layouts/            # Layouts de Nuxt
│   └── default.vue
├── pages/              # Páginas/Views
│   └── index.vue
├── public/             # Archivos estáticos
├── .gitignore          # Archivos a ignorar
├── Dockerfile          # Configuración Docker
├── docker-compose.yml  # Docker Compose
├── .gitlab-ci.yml      # Pipeline CI/CD
├── app.vue             # Root component
├── nuxt.config.ts      # Configuración de Nuxt
├── package.json        # Dependencias
├── README.md           # Documentación principal
└── README-GITLAB.md    # Documentación GitLab CI/CD
```

## 🐳 Docker

### Build y ejecutar con Docker

```bash
# Construir imagen
docker build -t devops-portfolio .

# Ejecutar contenedor
docker run -d -p 3000:3000 --name portfolio devops-portfolio

# Ver logs
docker logs -f portfolio

# Detener contenedor
docker stop portfolio
docker rm portfolio
```

### Docker Compose

```bash
# Levantar con docker-compose
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

## 🚀 GitLab CI/CD

El proyecto incluye un pipeline completo de GitLab CI/CD con 3 stages:

1. **BUILD**: Construye imagen Docker y la sube al registry
2. **TEST**: Ejecuta linting, build tests y security scan
3. **DEPLOY**: Despliega a staging (automático) y producción (manual)

Ver [README-GITLAB.md](./README-GITLAB.md) para más detalles sobre el pipeline.

## 🚢 Despliegue

El proyecto está listo para desplegar en:

- **Docker**: Con el Dockerfile incluido ✅
- **GitLab CI/CD**: Pipeline completo configurado ✅
- **Vercel**: Deploy automático desde Git
- **Netlify**: Deploy automático con build command `npm run generate`
- **Azure Static Web Apps**: Perfecto para este portfolio
- **GitHub Pages**: Con GitHub Actions
- **AWS Amplify**: Deploy automático

### Build para producción

```bash
# Build para producción con Node.js
npm run build

# Build con Docker
docker build -t devops-portfolio .

# Build para estático (SSG)
npm run generate
```

## 📝 Personalización

Edita los componentes en la carpeta `components/` para personalizar:
- Información personal
- Experiencia laboral
- Habilidades técnicas
- Enlaces de contacto
- Colores y estilos

## 📄 Licencia

MIT License

---

Desarrollado con ❤️ usando Nuxt.js
