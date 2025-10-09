// Footer component
import { BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold">Mini Udemy</span>
            </div>
            <p className="text-neutral-300 mb-4">
              Tu plataforma educativa favorita para aprender y enseñar. 
              Conectamos instructores expertos con estudiantes ávidos de conocimiento.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="/courses" className="text-neutral-300 hover:text-white transition-colors">
                  Explorar Cursos
                </a>
              </li>
              <li>
                <a href="/about" className="text-neutral-300 hover:text-white transition-colors">
                  Acerca de
                </a>
              </li>
              <li>
                <a href="/contact" className="text-neutral-300 hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Soporte</h3>
            <ul className="space-y-2">
              <li>
                <a href="/help" className="text-neutral-300 hover:text-white transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-neutral-300 hover:text-white transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="/terms" className="text-neutral-300 hover:text-white transition-colors">
                  Términos de Servicio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-300 text-sm">
              © 2025 Mini Udemy. Todos los derechos reservados.
            </p>
            <p className="text-neutral-300 text-sm mt-2 md:mt-0">
              Desarrollado por <span className="text-primary-400 font-medium">Jhorman Botello</span> (Full Stack Developer)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
