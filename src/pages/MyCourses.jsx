// My Courses page for students
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStudentEnrollments, getAllCourses } from '../services/firestoreService';
import { BookOpen, Play, Clock, CheckCircle } from 'lucide-react';

const MyCourses = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadMyCourses();
    }
  }, [user]);

  const loadMyCourses = async () => {
    // Get enrollments
    const enrollmentsResult = await getStudentEnrollments(user.uid);
    
    // Get all courses to match with enrollments
    const coursesResult = await getAllCourses();
    
    if (enrollmentsResult.success && coursesResult.success) {
      setEnrollments(enrollmentsResult.enrollments);
      setCourses(coursesResult.courses);
    }
    setLoading(false);
  };

  const getEnrolledCourses = () => {
    return enrollments.map(enrollment => {
      const course = courses.find(c => c.id === enrollment.courseId);
      return course ? { ...course, enrollment } : null;
    }).filter(Boolean);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const enrolledCourses = getEnrolledCourses();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mis Cursos
          </h1>
          <p className="text-gray-600">
            Continúa aprendiendo con tus cursos inscritos
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Cursos Inscritos</p>
                <p className="text-2xl font-bold text-gray-900">{enrolledCourses.length}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completados</p>
                <p className="text-2xl font-bold text-gray-900">
                  {enrolledCourses.filter(c => c.enrollment.progress === 100).length}
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Progreso</p>
                <p className="text-2xl font-bold text-gray-900">
                  {enrolledCourses.filter(c => c.enrollment.progress > 0 && c.enrollment.progress < 100).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Courses List */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Mis Cursos ({enrolledCourses.length})
            </h2>
          </div>

          <div className="p-6">
            {enrolledCourses.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No estás inscrito en ningún curso
                </h3>
                <p className="text-gray-600 mb-6">
                  Explora nuestros cursos y comienza a aprender
                </p>
                <Link to="/courses" className="btn-primary">
                  Explorar Cursos
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {enrolledCourses.map((course) => (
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
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                              <span>Instructor: {course.instructorName}</span>
                              <span>•</span>
                              <span>Inscrito: {formatDate(course.enrollment.enrolledAt)}</span>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                              <div 
                                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${course.enrollment.progress || 0}%` }}
                              ></div>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                              <span>Progreso: {course.enrollment.progress || 0}%</span>
                              <span>{course.enrollment.completedLessons?.length || 0} de {course.lessons?.length || 0} lecciones</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-4 lg:mt-0 lg:ml-4">
                        <Link
                          to={`/course/${course.id}`}
                          className="btn-primary"
                        >
                          <Play className="h-4 w-4 mr-1" />
                          {course.enrollment.progress === 100 ? 'Revisar' : 'Continuar'}
                        </Link>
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

export default MyCourses;
