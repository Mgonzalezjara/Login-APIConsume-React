import { Outlet } from 'react-router-dom';
import DashboardMenu from '../components/DashboardMenu';

function DashboardPage() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
      <p className="mb-4 text-gray-600">Bienvenido a tu panel principal.</p>
      
      {/* ✅ Nuevo menú */}
      <DashboardMenu />

      {/* Contenido dinámico */}
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardPage;
