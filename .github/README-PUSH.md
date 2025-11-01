# 📤 Subir a GitHub

Para subir este proyecto a tu repositorio de GitHub, ejecuta:

```bash
# 1. Si aún no tienes un repositorio en GitHub, créalo en github.com

# 2. Añade tu repositorio remoto
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git

# 3. Sube el código
git push -u origin main
```

Si prefieres usar SSH:
```bash
git remote add origin git@github.com:TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

## Importante:

1. Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub
2. Reemplaza `TU-REPOSITORIO` con el nombre de tu repositorio
3. Asegúrate de crear el repositorio en GitHub primero (vacío)

## Después de subir:

- Tu portfolio estará en GitHub
- El archivo `.gitlab-ci.yml` funcionará en GitLab si migras ahí
- Puedes configurar GitHub Actions para CI/CD también
