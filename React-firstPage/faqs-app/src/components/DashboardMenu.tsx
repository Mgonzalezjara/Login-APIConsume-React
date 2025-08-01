// src/components/DashboardMenu.tsx
import { NavLink } from 'react-router-dom';

export default function DashboardMenu() {
  const menuItems = [
    { name: 'Perfil', path: 'profile' },
    { name: 'Configuración', path: 'settings' },
  ];

  return (
    <nav className="flex space-x-4 bg-blue-500 p-4 rounded-lg shadow-md">
      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `px-4 py-2 rounded-md text-white font-semibold transition 
            ${isActive ? 'bg-blue-700' : 'hover:bg-blue-600'}`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
}
