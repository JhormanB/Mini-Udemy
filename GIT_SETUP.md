# 📚 Guía para Subir el Proyecto a GitHub

## 1. Crear Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com) e inicia sesión
2. Haz clic en el botón verde "New" o "+" en la esquina superior derecha
3. Selecciona "New repository"
4. Completa los campos:
   - **Repository name**: `Mini-Udemy` (o el nombre que prefieras)
   - **Description**: `Plataforma educativa tipo Udemy con React, Vite y Firebase`
   - **Visibility**: Public (para mostrar en tu portafolio)
   - **NO marques** "Add a README file" (ya tenemos uno)
   - **NO marques** "Add .gitignore" (ya tenemos uno)
5. Haz clic en "Create repository"

## 2. Conectar con tu repositorio local

Una vez creado el repositorio, GitHub te mostrará comandos. Usa estos:

```bash
# Conectar con el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/Mini-Udemy.git

# Cambiar a la rama main (si usas GitHub moderno)
git branch -M main

# Subir el código
git push -u origin main
```

## 3. Verificar que todo esté protegido

### ✅ Archivos que SÍ se subieron:
- Todo el código fuente
- Documentación completa
- Configuraciones (sin datos sensibles)
- README.md con instrucciones

### ❌ Archivos que NO se subieron (protegidos):
- `src/services/firebase.js` (contiene claves reales)
- `.env` (variables de entorno)
- `node_modules/` (dependencias)
- Archivos temporales

## 4. Comandos adicionales útiles

```bash
# Ver el estado del repositorio
git status

# Ver el historial de commits
git log --oneline

# Ver archivos ignorados
git status --ignored

# Actualizar después de cambios
git add .
git commit -m "descripción del cambio"
git push
```

## 5. Configurar Firebase después del push

1. Clona tu repositorio en otra máquina
2. Copia `src/services/firebase.example.js` a `src/services/firebase.js`
3. Configura tus credenciales reales de Firebase
4. Ejecuta `npm install && npm run dev`

## 🎯 Resultado Final

Tu repositorio estará listo para:
- ✅ Mostrar en tu portafolio
- ✅ Compartir con otros desarrolladores
- ✅ Desplegar en Vercel/Netlify
- ✅ Colaborar en equipo
- ✅ Mantener privacidad de datos sensibles
