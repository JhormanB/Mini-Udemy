// Main layout component with header and footer
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import RoleDebug from './RoleDebug';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <RoleDebug />
    </div>
  );
};

export default Layout;
