# 📸 Instrucciones para Agregar Tu Foto de Perfil

Actualmente el portfolio muestra un placeholder con un ícono. Para agregar tu foto de perfil:

## Pasos a seguir:

1. **Prepara tu foto:**
   - Tamaño recomendado: 600x600 píxeles o mayor
   - Formato: JPG, PNG o WebP
   - Aspecto: Cuadrado (1:1)
   - Peso: Menos de 1MB es ideal

2. **Coloca la imagen:**
   - Nombra tu foto como: `profile.jpg`
   - Colócala en la carpeta: `public/profile.jpg`

3. **Edita el componente:**
   - Abre: `components/AboutSection.vue`
   - Busca la línea 12-16 (dentro de `profile-photo-wrapper`)
   - Reemplaza el placeholder con:
   
```vue
<div class="profile-photo-wrapper">
  <img src="/profile.jpg" alt="Tu Nombre" class="profile-photo" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
  <div class="profile-placeholder" style="display: none;">
    <i class="bi bi-person-circle"></i>
  </div>
</div>
```

## Ejemplo:

```bash
# Desde la raíz del proyecto
cp /ruta/a/tu/foto.jpg public/profile.jpg

# Luego edita components/AboutSection.vue como se indica arriba
```

## Fallback automático:

Si la foto falla al cargar, se mostrará automáticamente el ícono placeholder con el gradiente morado.

## ¡Listo!

Tu foto aparecerá circular con efectos hover en la sección "Sobre Mí".

