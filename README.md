# 🎓 Mini Udemy - Plataforma Educativa

Una plataforma educativa moderna tipo "Mini Udemy" construida con React, Vite y Firebase, donde instructores pueden crear cursos y estudiantes pueden inscribirse y hacer seguimiento de su progreso.

## 📋 Descripción del Proyecto

**Mini Udemy** es una aplicación web educativa que conecta instructores expertos con estudiantes ávidos de conocimiento. La plataforma permite a los instructores crear, editar y administrar cursos, mientras que los estudiantes pueden registrarse, buscar, inscribirse y visualizar contenido educativo de manera organizada.

### ¿Por qué existe este proyecto?

Este proyecto nace como una muestra profesional de desarrollo Full Stack con enfoque en aplicaciones educativas modernas. Demuestra habilidades en:

- Desarrollo frontend con React y tecnologías modernas
- Integración con Firebase como backend serverless
- Manejo de autenticación y autorización
- Arquitectura escalable y mantenible
- UI/UX moderna y responsiva

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **React Router** - Enrutamiento del lado del cliente
- **TailwindCSS** - Framework de CSS utilitario
- **Lucide React** - Iconos modernos y consistentes

### Backend (Serverless)
- **Firebase Authentication** - Autenticación de usuarios
- **Cloud Firestore** - Base de datos NoSQL en tiempo real
- **Firebase Storage** - Almacenamiento de archivos
- **Firebase Hosting** - Despliegue y hosting (recomendado)

### Herramientas de Desarrollo
- **ESLint** - Linter para JavaScript
- **PostCSS** - Procesador de CSS
- **Autoprefixer** - Prefijos CSS automáticos

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header.jsx      # Navegación principal
│   ├── Footer.jsx      # Pie de página
│   ├── Layout.jsx      # Layout principal
│   └── ProtectedRoute.jsx # Protección de rutas
├── pages/              # Páginas principales
│   ├── Home.jsx        # Página de inicio
│   ├── Login.jsx       # Inicio de sesión
│   ├── Register.jsx    # Registro de usuarios
│   ├── Courses.jsx     # Listado de cursos
│   ├── CourseDetail.jsx # Detalle del curso
│   ├── Dashboard.jsx   # Panel del instructor
│   ├── MyCourses.jsx   # Cursos del estudiante
│   └── CreateCourse.jsx # Crear nuevo curso
├── context/            # Contextos globales
│   └── AuthContext.jsx # Estado de autenticación
├── services/           # Conexión con Firebase
│   ├── firebase.js     # Configuración de Firebase
│   ├── authService.js  # Servicios de autenticación
│   ├── firestoreService.js # Operaciones de base de datos
│   └── storageService.js # Gestión de archivos
├── hooks/              # Custom hooks (futuro)
├── utils/              # Funciones auxiliares (futuro)
├── App.jsx             # Enrutamiento y layout general
└── main.jsx           # Punto de entrada de la aplicación
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- Cuenta de Firebase

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd Mini-Udemy
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto
3. Habilita los siguientes servicios:
   - **Authentication** (Email/Password)
   - **Firestore Database**
   - **Storage**
4. Obtén tu configuración de Firebase
5. Actualiza el archivo `src/services/firebase.js` con tu configuración:

```javascript
const firebaseConfig = {
  apiKey: "tu-api-key-aqui",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

### 4. Configurar reglas de Firestore

En Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Cursos: lectura pública, escritura solo para instructores
    match /courses/{courseId} {
      allow read: if true;
      allow write: if request.auth != null && 
                      request.auth.uid == resource.data.instructorId;
    }
    
    // Inscripciones: lectura/escritura para usuarios autenticados
    match /enrollments/{enrollmentId} {
      allow read, write: if request.auth != null && 
                            request.auth.uid == resource.data.studentId;
    }
  }
}
```

### 5. Ejecutar el proyecto
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📱 Funcionalidades Implementadas

### 🔐 Sistema de Autenticación
- ✅ Registro de usuarios (estudiantes e instructores)
- ✅ Inicio de sesión con email y contraseña
- ✅ Protección de rutas basada en roles
- ✅ Gestión de sesiones persistentes

### 👨‍🏫 Módulo de Instructores
- ✅ Dashboard personal con estadísticas
- ✅ Creación de cursos con información completa
- ✅ Gestión de lecciones y contenido
- ✅ Visualización de cursos creados
- ✅ Interfaz para editar cursos (estructura preparada)

### 👨‍🎓 Módulo de Estudiantes
- ✅ Navegación y búsqueda de cursos
- ✅ Inscripción en cursos
- ✅ Visualización de contenido del curso
- ✅ Seguimiento de progreso
- ✅ Panel "Mis Cursos" personalizado

### 🌐 Funcionalidades Generales
- ✅ Interfaz moderna y responsiva
- ✅ Navegación intuitiva
- ✅ Búsqueda de cursos
- ✅ Sistema de roles (instructor/estudiante)
- ✅ Sincronización en tiempo real con Firestore

## 🔮 Funcionalidades Futuras

### Expansiones Planificadas
- 🔄 Chat o foro por curso
- 🏆 Certificados de finalización
- 💳 Integración de pagos (Stripe/MercadoPago)
- 👑 Panel administrativo global
- 🤖 Recomendaciones personalizadas con IA
- 📊 Analytics avanzados para instructores
- 🎥 Reproductor de video integrado
- 📱 Aplicación móvil (React Native)

### Mejoras Técnicas
- ⚡ Optimización de rendimiento
- 🔍 Búsqueda avanzada con Algolia
- 🌙 Modo oscuro
- 🌍 Internacionalización (i18n)
- 📧 Notificaciones por email
- 🔔 Notificaciones push

## 🚀 Despliegue

### Firebase Hosting (Recomendado)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Vercel (Alternativa)
```bash
npm install -g vercel
vercel login
vercel --prod
```

## 🤝 Contribución

Este proyecto está diseñado como una muestra profesional. Si deseas contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Créditos

**Desarrollado por Jhorman Botello** - Full Stack Developer

- 🐙 GitHub: [@jhormanbotello](https://github.com/jhormanbotello)
- 💼 LinkedIn: [Jhorman Botello](https://linkedin.com/in/jhormanbotello)
- 📧 Email: jhormanbotello@email.com

---

## 📞 Soporte

Si tienes preguntas o necesitas ayuda con el proyecto:

1. Revisa la documentación de Firebase
2. Consulta los issues del repositorio
3. Contacta al desarrollador

---

*Este proyecto fue desarrollado como una demostración de habilidades en desarrollo Full Stack moderno, utilizando las mejores prácticas y tecnologías actuales del mercado.*