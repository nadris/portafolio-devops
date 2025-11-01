<template>
  <section id="contact" class="py-5 bg-light">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 text-center mb-5">
          <h2 class="section-title">Contacto</h2>
          <div class="title-underline"></div>
          <p class="lead">¿Listo para comenzar un proyecto juntos?</p>
        </div>
      </div>
      
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="contact-cards">
            <div class="contact-card">
              <i class="bi bi-envelope-fill"></i>
              <h5>Email</h5>
              <p>devops@portfolio.com</p>
            </div>
            <div class="contact-card">
              <i class="bi bi-linkedin"></i>
              <h5>LinkedIn</h5>
              <p>linkedin.com/in/devops-engineer</p>
            </div>
            <div class="contact-card">
              <i class="bi bi-github"></i>
              <h5>GitHub</h5>
              <p>github.com/devops-engineer</p>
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

.contact-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.contact-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.contact-card i {
  font-size: 2.5rem;
  color: #007bff;
  margin-bottom: 1rem;
}

.contact-card h5 {
  color: #343a40;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.contact-card p {
  color: #6c757d;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .contact-cards {
    grid-template-columns: 1fr;
  }
}
</style>

