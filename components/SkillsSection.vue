<template>
  <section id="skills" class="py-5 bg-light">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 text-center mb-5">
          <h2 class="section-title">Habilidades Técnicas</h2>
          <div class="title-underline"></div>
        </div>
      </div>
      
      <!-- Cloud Platforms -->
      <div class="row mb-5">
        <div class="col-lg-12 mb-4">
          <h3 class="text-center mb-4">
            <i class="bi bi-cloud"></i> Plataformas Cloud
          </h3>
        </div>
        
        <!-- Azure Card -->
        <div class="col-lg-6 mb-4">
          <div class="skill-card h-100">
            <div class="skill-icon">
              <i class="bi bi-microsoft"></i>
            </div>
            <h4>Microsoft Azure</h4>
            <ul class="skill-list">
              <li><i class="bi bi-check-circle"></i> Azure DevOps & Pipelines</li>
              <li><i class="bi bi-check-circle"></i> Azure Kubernetes Service (AKS)</li>
              <li><i class="bi bi-check-circle"></i> Azure Container Registry</li>
              <li><i class="bi bi-check-circle"></i> Azure Functions & Logic Apps</li>
              <li><i class="bi bi-check-circle"></i> Azure ARM Templates</li>
              <li><i class="bi bi-check-circle"></i> Azure Monitor & Application Insights</li>
              <li><i class="bi bi-check-circle"></i> Azure Key Vault & Security</li>
            </ul>
          </div>
        </div>
        
        <!-- OpenShift Card -->
        <div class="col-lg-6 mb-4">
          <div class="skill-card h-100">
            <div class="skill-icon">
              <i class="bi bi-box"></i>
            </div>
            <h4>Red Hat OpenShift</h4>
            <ul class="skill-list">
              <li><i class="bi bi-check-circle"></i> Cluster Management & Setup</li>
              <li><i class="bi bi-check-circle"></i> Container Orchestration</li>
              <li><i class="bi bi-check-circle"></i> CI/CD Integration (Jenkins, Tekton)</li>
              <li><i class="bi bi-check-circle"></i> Operators & Helm Charts</li>
              <li><i class="bi bi-check-circle"></i> Service Mesh & Istio</li>
              <li><i class="bi bi-check-circle"></i> BuildConfig & DeploymentConfig</li>
              <li><i class="bi bi-check-circle"></i> Monitoring & Logging (Prometheus, Grafana)</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Other Skills -->
      <div class="row">
        <div class="col-lg-4 mb-4">
          <div class="skill-card h-100">
            <div class="skill-icon">
              <i class="bi bi-terminal"></i>
            </div>
            <h4>Automatización</h4>
            <ul class="skill-list">
              <li><i class="bi bi-check-circle"></i> Terraform</li>
              <li><i class="bi bi-check-circle"></i> Ansible</li>
              <li><i class="bi bi-check-circle"></i> Python & Bash</li>
              <li><i class="bi bi-check-circle"></i> PowerShell</li>
            </ul>
          </div>
        </div>
        
        <div class="col-lg-4 mb-4">
          <div class="skill-card h-100">
            <div class="skill-icon">
              <i class="bi bi-git"></i>
            </div>
            <h4>CI/CD</h4>
            <ul class="skill-list">
              <li><i class="bi bi-check-circle"></i> Jenkins</li>
              <li><i class="bi bi-check-circle"></i> GitLab CI</li>
              <li><i class="bi bi-check-circle"></i> GitHub Actions</li>
              <li><i class="bi bi-check-circle"></i> Tekton</li>
            </ul>
          </div>
        </div>
        
        <div class="col-lg-4 mb-4">
          <div class="skill-card h-100">
            <div class="skill-icon">
              <i class="bi bi-layers"></i>
            </div>
            <h4>Contenedores</h4>
            <ul class="skill-list">
              <li><i class="bi bi-check-circle"></i> Docker</li>
              <li><i class="bi bi-check-circle"></i> Kubernetes</li>
              <li><i class="bi bi-check-circle"></i> Helm</li>
              <li><i class="bi bi-check-circle"></i> Podman</li>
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

.skill-card {
  background: white;
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.skill-icon {
  font-size: 3rem;
  color: #007bff;
  text-align: center;
  margin-bottom: 1.5rem;
}

.skill-card h4 {
  color: #343a40;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-align: center;
}

.skill-list {
  list-style: none;
  padding: 0;
}

.skill-list li {
  padding: 0.75rem 0;
  border-bottom: 1px solid #f0f0f0;
  color: #555;
}

.skill-list li:last-child {
  border-bottom: none;
}

.skill-list i {
  color: #28a745;
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
}
</style>

