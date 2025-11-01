<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
    <div class="container">
      <NuxtLink class="navbar-brand" to="/">
        <i class="bi bi-code-slash"></i> DevOps Portfolio
      </NuxtLink>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <NuxtLink class="nav-link" to="#home" @click="scrollToSection">Inicio</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="#about" @click="scrollToSection">Sobre Mí</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="#skills" @click="scrollToSection">Habilidades</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="#experience" @click="scrollToSection">Experiencia</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="#contact" @click="scrollToSection">Contacto</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
const scrollToSection = (event) => {
  event.preventDefault()
  const href = event.target.getAttribute('href')
  const targetId = href.replace('#', '')
  const targetElement = document.getElementById(targetId)
  
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  // Navbar background on scroll
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar')
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = '#212529'
      navbar.style.transition = 'background-color 0.3s ease'
    } else {
      navbar.style.backgroundColor = 'transparent'
    }
  })
})
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
  font-weight: 600;
}

.navbar-brand i {
  margin-right: 0.5rem;
}

.nav-link {
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #007bff !important;
}

.navbar {
  background-color: transparent;
}
</style>

