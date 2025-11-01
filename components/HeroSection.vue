<template>
  <section id="home" class="hero-section">
    <div class="container">
      <div class="row align-items-center min-vh-100">
        <div class="col-lg-6">
          <h1 class="display-4 fw-bold mb-4">DevOps Engineer</h1>
          <p class="lead mb-4">
            Especializado en Azure y OpenShift, transformando infraestructuras tradicionales 
            en soluciones cloud-native escalables y seguras.
          </p>
          <div class="d-flex gap-3">
            <a href="#contact" class="btn btn-primary btn-lg" @click="scrollToContact">
              <i class="bi bi-envelope"></i> Contáctame
            </a>
            <a href="#experience" class="btn btn-outline-light btn-lg" @click="scrollToExperience">
              <i class="bi bi-briefcase"></i> Ver Proyectos
            </a>
          </div>
        </div>
        <div class="col-lg-6 text-center">
          <div class="hero-image">
            <i class="bi bi-cloud-check"></i>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollToContact = (e) => {
  e.preventDefault()
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToExperience = (e) => {
  e.preventDefault()
  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding-top: 80px;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') no-repeat bottom;
  background-size: cover;
  opacity: 0.3;
}

.hero-image {
  font-size: 12rem;
  color: rgba(255, 255, 255, 0.2);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.btn {
  border-radius: 50px;
  padding: 0.75rem 2rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .hero-image {
    font-size: 8rem;
    margin-top: 2rem;
  }
  
  .hero-section h1 {
    font-size: 2rem;
  }
}

@media (max-width: 576px) {
  .hero-image {
    font-size: 6rem;
  }
}
</style>

