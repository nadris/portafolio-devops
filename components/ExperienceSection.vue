<template>
  <section id="experience" class="py-5">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 text-center mb-5">
          <h2 class="section-title">Experiencia</h2>
          <div class="title-underline"></div>
        </div>
      </div>
      
      <div class="row">
        <div class="col-lg-6 mb-4">
          <div class="experience-card h-100">
            <div class="experience-badge">
              <i class="bi bi-microsoft"></i>
            </div>
            <h4>Azure Cloud Architect</h4>
            <span class="text-muted">2022 - Presente</span>
            <ul class="experience-list">
              <li>Diseño e implementación de arquitecturas cloud altamente disponibles en Azure</li>
              <li>Gestión de clusters AKS para aplicaciones microservicios</li>
              <li>Automatización de pipelines CI/CD con Azure DevOps</li>
              <li>Implementación de políticas de seguridad y cumplimiento</li>
              <li>Optimización de costos y recursos cloud</li>
            </ul>
          </div>
        </div>
        
        <div class="col-lg-6 mb-4">
          <div class="experience-card h-100">
            <div class="experience-badge">
              <i class="bi bi-box"></i>
            </div>
            <h4>OpenShift Platform Engineer</h4>
            <span class="text-muted">2020 - 2022</span>
            <ul class="experience-list">
              <li>Administración y configuración de clusters OpenShift on-premise</li>
              <li>Implementación de pipelines CI/CD con Jenkins y Tekton</li>
              <li>Gestión de Operators y despliegues automatizados</li>
              <li>Implementación de Service Mesh con Istio</li>
              <li>Migración de aplicaciones monolíticas a microservicios</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div class="row">
        <div class="col-lg-12">
          <div class="experience-card">
            <div class="experience-badge">
              <i class="bi bi-tools"></i>
            </div>
            <h4>DevOps Engineer</h4>
            <span class="text-muted">2018 - 2020</span>
            <ul class="experience-list">
              <li>Automatización de infraestructura con Terraform y Ansible</li>
              <li>Configuración de monitoreo con Prometheus y Grafana</li>
              <li>Implementación de estrategias de backup y disaster recovery</li>
              <li>Gestión de secrets con HashiCorp Vault</li>
              <li>Mentoring de equipos en prácticas DevOps</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #343a40;
  margin-bottom: 1rem;
}

.title-underline {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #007bff, #17a2b8);
  margin: 0 auto 3rem;
  border-radius: 2px;
}

.experience-card {
  background: white;
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  border-left: 4px solid #007bff;
}

.experience-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.experience-badge {
  display: inline-block;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #007bff, #17a2b8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.experience-badge i {
  font-size: 1.5rem;
  color: white;
}

.experience-card h4 {
  color: #343a40;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.experience-card .text-muted {
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  display: block;
}

.experience-list {
  list-style: none;
  padding: 0;
}

.experience-list li {
  padding: 0.75rem 0;
  padding-left: 1.5rem;
  position: relative;
  color: #555;
}

.experience-list li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: #007bff;
  font-weight: bold;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
}
</style>

