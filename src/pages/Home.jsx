// Home page component
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Users, Award, Play } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <BookOpen className="h-12 w-12 text-primary-600" />,
      title: "Cursos de Calidad",
      description: "Aprende con los mejores instructores y contenido de alta calidad."
    },
    {
      icon: <Users className="h-12 w-12 text-primary-600" />,
      title: "Comunidad Activa",
      description: "Conecta con otros estudiantes y comparte tu experiencia."
    },
    {
      icon: <Award className="h-12 w-12 text-primary-600" />,
      title: "Certificaciones",
      description: "Obtén certificados al completar tus cursos exitosamente."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Aprende sin Límites
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Únete a miles de estudiantes que están transformando sus carreras con nuestros cursos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                <Play className="h-5 w-5 mr-2" />
                Explorar Cursos
              </Link>
              {!isAuthenticated && (
                <Link to="/register" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                  Comenzar Gratis
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir Mini Udemy?
            </h2>
            <p className="text-xl text-gray-600">
              Ofrecemos la mejor experiencia de aprendizaje online
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Únete a nuestra comunidad de aprendices y comienza tu viaje educativo hoy
          </p>
          {!isAuthenticated ? (
            <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              Crear Cuenta Gratuita
            </Link>
          ) : (
            <Link to="/courses" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              Ver Mis Cursos
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
