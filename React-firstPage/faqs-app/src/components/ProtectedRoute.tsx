import React from 'react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { jwtToken, userData } = useAuth();

  // ❌ Si no hay token o no hay paciente válido, redirige al login
  if (!jwtToken || !userData?.paciente || userData.profesional) {
    return <Navigate to="/" replace />;
  }

  // ✅ Si está autenticado y es paciente, muestra el contenido
  return <>{children}</>;
}
