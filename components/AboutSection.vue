<template>
  <section id="about" class="py-5">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 text-center mb-5">
          <h2 class="section-title">Sobre Mí</h2>
          <div class="title-underline"></div>
        </div>
      </div>
      <div class="row align-items-center">
        <div class="col-lg-6">
          <div class="profile-photo-wrapper">
            <div class="profile-placeholder">
              <i class="bi bi-person-circle"></i>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <h3 class="mb-4">Ingeniero DevOps Apasionado</h3>
          <p class="lead">
            Con experiencia en implementación y gestión de infraestructuras cloud, 
            automatización de pipelines CI/CD y orquestación de contenedores.
          </p>
          <p>
            Mi enfoque se centra en crear entornos eficientes, seguros y escalables, 
            aprovechando las mejores prácticas de DevOps y las capacidades avanzadas 
            de plataformas como Azure y OpenShift.
          </p>
          <p>
            Continuamente busco optimizar procesos, reducir tiempos de despliegue 
            y mejorar la calidad del software mediante la automatización y el monitoreo continuo.
          </p>
        </div>
      </div>
      <div class="row mt-5">
        <div class="col-lg-12">
          <div class="stats-grid">
            <div class="stat-card">
              <i class="bi bi-code-square"></i>
              <h3>50+</h3>
              <p>Proyectos Implementados</p>
            </div>
            <div class="stat-card">
              <i class="bi bi-cloud-upload"></i>
              <h3>100%</h3>
              <p>Cloud Native</p>
            </div>
            <div class="stat-card">
              <i class="bi bi-shield-check"></i>
              <h3>24/7</h3>
              <p>Disponibilidad</p>
            </div>
            <div class="stat-card">
              <i class="bi bi-graph-up"></i>
              <h3>99.9%</h3>
              <p>Uptime</p>
            </div>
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

.profile-photo-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2rem;
}

.profile-photo {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #007bff;
  box-shadow: 0 10px 40px rgba(0, 123, 255, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.profile-photo:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 50px rgba(0, 123, 255, 0.4);
}

.profile-placeholder {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 5px solid #007bff;
  box-shadow: 0 10px 40px rgba(0, 123, 255, 0.3);
}

.profile-placeholder i {
  font-size: 150px;
  color: white;
  opacity: 0.9;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-10px);
}

.stat-card i {
  font-size: 2.5rem;
  color: #007bff;
  margin-bottom: 1rem;
}

.stat-card h3 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #007bff;
  margin-bottom: 0.5rem;
}

.stat-card p {
  color: #6c757d;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .profile-photo,
  .profile-placeholder {
    width: 200px;
    height: 200px;
  }
  
  .profile-placeholder i {
    font-size: 100px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .profile-photo,
  .profile-placeholder {
    width: 150px;
    height: 150px;
  }
  
  .profile-placeholder i {
    font-size: 75px;
  }
}
</style>

