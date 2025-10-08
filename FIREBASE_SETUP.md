# 🔥 Configuración de Firebase

## Pasos para configurar Firebase en tu proyecto

### 1. Crear proyecto en Firebase Console
1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Crear proyecto"
3. Sigue las instrucciones del asistente

### 2. Configurar servicios necesarios

#### Authentication
1. En el menú lateral, ve a "Authentication"
2. Haz clic en "Comenzar"
3. Ve a la pestaña "Sign-in method"
4. Habilita "Email/Password"

#### Firestore Database
1. En el menú lateral, ve a "Firestore Database"
2. Haz clic en "Crear base de datos"
3. Selecciona "Comenzar en modo de prueba"
4. Elige una ubicación para tu base de datos

#### Storage
1. En el menú lateral, ve a "Storage"
2. Haz clic en "Comenzar"
3. Acepta las reglas de seguridad por defecto

### 3. Obtener configuración del proyecto
1. Ve a "Configuración del proyecto" (ícono de engranaje)
2. Scroll hacia abajo hasta "Tus aplicaciones"
3. Haz clic en el ícono de web (</>)
4. Registra tu app con un nombre
5. Copia la configuración que aparece

### 4. Configurar en tu proyecto
1. Copia `src/services/firebase.example.js` a `src/services/firebase.js`
2. Reemplaza los valores de `firebaseConfig` con tu configuración real
3. ¡Listo! Tu proyecto ya está conectado a Firebase

### 5. Reglas de Firestore (Importante)
En Firebase Console > Firestore Database > Rules, reemplaza con:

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

### 6. Reglas de Storage (Importante)
En Firebase Console > Storage > Rules, reemplaza con:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /courses/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## ⚠️ Importante
- **NUNCA** subas tu archivo `firebase.js` con datos reales a Git
- Usa el archivo `.gitignore` para excluir archivos sensibles
- Mantén tus claves de API seguras
