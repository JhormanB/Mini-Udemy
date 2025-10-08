// User profile page
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserRole } from '../services/authService';
import { User, GraduationCap, Settings, Save } from 'lucide-react';

const Profile = () => {
  const { user, role } = useAuth();
  const [currentRole, setCurrentRole] = useState(role);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setCurrentRole(role);
  }, [role]);

  const handleRoleChange = async (e) => {
    e.preventDefault();
    if (!user || !currentRole) return;

    setLoading(true);
    setMessage('');

    const result = await updateUserRole(user.uid, currentRole);
    
    if (result.success) {
      setMessage('Rol actualizado exitosamente');
      // Force reload to update the context
      window.location.reload();
    } else {
      setMessage('Error al actualizar el rol: ' + result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mi Perfil
          </h1>
          <p className="text-gray-600">
            Gestiona tu información personal y configuración de cuenta
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Información Personal
                </h2>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={user?.displayName || ''}
                    disabled
                    className="input-field bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="input-field bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ID de Usuario
                  </label>
                  <input
                    type="text"
                    value={user?.uid || ''}
                    disabled
                    className="input-field bg-gray-100 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Role Settings */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Configuración de Rol
                </h2>
              </div>

              <div className="p-6">
                <form onSubmit={handleRoleChange}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de Cuenta
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="role"
                          value="student"
                          checked={currentRole === 'student'}
                          onChange={(e) => setCurrentRole(e.target.value)}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <div className="ml-3">
                          <div className="flex items-center">
                            <GraduationCap className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium text-gray-900">Estudiante</span>
                          </div>
                          <p className="text-xs text-gray-500">Puede inscribirse en cursos y aprender</p>
                        </div>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="role"
                          value="instructor"
                          checked={currentRole === 'instructor'}
                          onChange={(e) => setCurrentRole(e.target.value)}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <div className="ml-3">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium text-gray-900">Instructor</span>
                          </div>
                          <p className="text-xs text-gray-500">Puede crear y gestionar cursos</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {message && (
                    <div className={`mb-4 p-3 rounded-lg text-sm ${
                      message.includes('Error') 
                        ? 'bg-red-50 text-red-600 border border-red-200' 
                        : 'bg-green-50 text-green-600 border border-green-200'
                    }`}>
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || currentRole === role}
                    className="btn-primary w-full"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Guardar Cambios
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="text-sm font-medium text-blue-900 mb-2">
                    💡 Información
                  </h3>
                  <p className="text-xs text-blue-700">
                    Cambiar tu rol afectará las funciones disponibles en la plataforma. 
                    Los instructores pueden crear cursos, mientras que los estudiantes pueden inscribirse.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
