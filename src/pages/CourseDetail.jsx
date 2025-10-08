// Course detail page
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCourse, enrollInCourse } from '../services/firestoreService';
import { BookOpen, Clock, Users, Star, Play, Download, CheckCircle } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  const { user, isStudent } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    loadCourse();
  }, [id]);

  const loadCourse = async () => {
    const result = await getCourse(id);
    if (result.success) {
      setCourse(result.course);
      // Check if user is enrolled (you might want to implement this)
      setEnrolled(false); // Placeholder
    }
    setLoading(false);
  };

  const handleEnroll = async () => {
    if (!user || !isStudent) return;
    
    setEnrolling(true);
    const result = await enrollInCourse(id, user.uid);
    
    if (result.success) {
      setEnrolled(true);
    }
    setEnrolling(false);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Fecha no disponible';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Curso no encontrado</h2>
          <Link to="/courses" className="btn-primary">
            Volver a Cursos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="card mb-8">
              <div className="h-64 bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <BookOpen className="h-20 w-20 text-white opacity-50" />
                )}
              </div>
              
              <div className="p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {course.title}
                </h1>
                
                <p className="text-lg text-gray-600 mb-6">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-5 w-5 mr-2" />
                    <span>{course.instructorName}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{course.duration || 'No especificado'}</span>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Star className="h-5 w-5 mr-2 text-yellow-400" />
                    <span>{course.rating || 'Sin calificar'}</span>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <BookOpen className="h-5 w-5 mr-2" />
                    <span>{course.lessons?.length || 0} lecciones</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Content */}
            <div className="card mb-8">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Contenido del Curso
                </h2>
                
                {course.lessons && course.lessons.length > 0 ? (
                  <div className="space-y-4">
                    {course.lessons.map((lesson, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                              {index + 1}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                              <p className="text-sm text-gray-600">{lesson.description}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {lesson.videoUrl && (
                              <Play className="h-4 w-4 text-gray-400" />
                            )}
                            {lesson.materials && lesson.materials.length > 0 && (
                              <Download className="h-4 w-4 text-gray-400" />
                            )}
                            {enrolled && (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">No hay lecciones disponibles aún.</p>
                )}
              </div>
            </div>

            {/* Instructor Info */}
            <div className="card">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Acerca del Instructor
                </h2>
                
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary-600" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {course.instructorName}
                    </h3>
                    <p className="text-gray-600 mb-2">
                      {course.instructorBio || 'Instructor experimentado'}
                    </p>
                    <div className="text-sm text-gray-500">
                      Creado el {formatDate(course.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {course.price ? `$${course.price}` : 'Gratis'}
                  </div>
                  <p className="text-gray-600">
                    Acceso de por vida
                  </p>
                </div>

                {enrolled ? (
                  <div className="text-center">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      ¡Ya estás inscrito!
                    </h3>
                    <Link
                      to="/my-courses"
                      className="btn-primary w-full"
                    >
                      Continuar Aprendiendo
                    </Link>
                  </div>
                ) : (
                  <div>
                    {user && isStudent ? (
                      <button
                        onClick={handleEnroll}
                        disabled={enrolling}
                        className="btn-primary w-full"
                      >
                        {enrolling ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                        ) : (
                          'Inscribirse Ahora'
                        )}
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <Link to="/register" className="btn-primary w-full">
                          Registrarse para Inscribirse
                        </Link>
                        <Link to="/login" className="btn-outline w-full">
                          Iniciar Sesión
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Incluye:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Acceso de por vida
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Materiales descargables
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Certificado de finalización
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Soporte del instructor
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
