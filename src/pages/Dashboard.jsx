// Instructor dashboard page
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCoursesByInstructor } from '../services/firestoreService';
import { Plus, BookOpen, Users, Eye, Edit, Trash2, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadCourses();
    }
  }, [user]);

  const loadCourses = async () => {
    console.log('Loading courses for instructor:', user.uid);
    const result = await getCoursesByInstructor(user.uid);
    console.log('Courses result:', result);
    if (result.success) {
      setCourses(result.courses);
      console.log('Courses loaded:', result.courses.length);
    } else {
      console.error('Error loading courses:', result.error);
    }
    setLoading(false);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Fecha no disponible';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Mock stats - you would get these from your database
  const stats = {
    totalStudents: 156,
    totalRevenue: 2450,
    averageRating: 4.8,
    completionRate: 87
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard del Instructor
            </h1>
            <p className="text-gray-600 mt-1">
              Bienvenido, {user?.displayName}
            </p>
            <div className="flex items-center mt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                👨‍🏫 Instructor
              </span>
            </div>
          </div>
          
          <Link to="/create-course" className="btn-primary mt-4 md:mt-0">
            <Plus className="h-5 w-5 mr-2" />
            Crear Nuevo Curso
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Estudiantes</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ingresos</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Eye className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Calificación</p>
                <p className="text-2xl font-bold text-gray-900">{stats.averageRating}/5</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Finalización</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completionRate}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Mis Cursos ({courses.length})
              </h2>
            </div>
          </div>

          <div className="p-6">
            {courses.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No tienes cursos aún
                </h3>
                <p className="text-gray-600 mb-6">
                  Crea tu primer curso y comienza a enseñar
                </p>
                <Link to="/create-course" className="btn-primary">
                  <Plus className="h-5 w-5 mr-2" />
                  Crear Mi Primer Curso
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {courses.map((course) => (
                  <div key={course.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          <div className="h-20 w-32 bg-gradient-to-r from-primary-400 to-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            {course.thumbnail ? (
                              <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <BookOpen className="h-8 w-8 text-white opacity-50" />
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {course.title}
                            </h3>
                            <p className="text-gray-600 mb-2 line-clamp-2">
                              {course.description}
                            </p>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Creado: {formatDate(course.createdAt)}</span>
                              <span>•</span>
                              <span>{course.lessons?.length || 0} lecciones</span>
                              <span>•</span>
                              <span>{course.enrolledStudents || 0} estudiantes</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-4 lg:mt-0 lg:ml-4">
                        <Link
                          to={`/course/${course.id}`}
                          className="btn-secondary"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Link>
                        
                        <Link
                          to={`/edit-course/${course.id}`}
                          className="btn-outline"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Link>
                        
                        <button className="btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
