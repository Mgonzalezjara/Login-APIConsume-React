import React, { createContext, useContext, useState } from 'react';
import { login as apiLogin, fetchUserData } from '../services/authService';

interface AuthContextType {
  jwtToken: string | null;
  userEmail: string | null;
  userData: any;
  userUUID: string | null;
  pacienteUUID: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setPacienteUUID: (uuid: string) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [jwtToken, setJwtToken] = useState<string | null>(localStorage.getItem('jwtToken'));
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem('userEmail'));
  const [userData, setUserData] = useState<any>(JSON.parse(localStorage.getItem('userData') || 'null'));
  const [userUUID, setUserUUID] = useState<string | null>(localStorage.getItem('userUUID'));
  const [pacienteUUID, setPacienteUUIDState] = useState<string | null>(localStorage.getItem('pacienteUUID'));

const login = async (email: string, password: string) => {
  const data = await apiLogin(email, password);
  setJwtToken(data.jwt);
  setUserEmail(data.user.email);
  localStorage.setItem('jwtToken', data.jwt);
  localStorage.setItem('userEmail', data.user.email);

  const user = await fetchUserData(data.jwt);

  // 🔴 Verificar que es paciente válido
  if (!user.paciente || user.profesional) {
    throw new Error('Solo pacientes pueden iniciar sesión.');
  }

  setUserData(user);
  localStorage.setItem('userData', JSON.stringify(user));

  const profUUID = user.profesional?.uuid || null;
  const pacUUID = user.paciente?.uuid || null;
  setUserUUID(profUUID);
  setPacienteUUIDState(pacUUID);

  if (profUUID) localStorage.setItem('userUUID', profUUID);
  if (pacUUID) localStorage.setItem('pacienteUUID', pacUUID);
};


  const logout = () => {
    setJwtToken(null);
    setUserEmail(null);
    setUserData(null);
    setUserUUID(null);
    setPacienteUUIDState(null);
    localStorage.clear();
  };

  const setPacienteUUID = (uuid: string) => {
    setPacienteUUIDState(uuid);
    localStorage.setItem('pacienteUUID', uuid);
  };

  // 👇 ESTA PARTE ES LA CRÍTICA
  return (
    <AuthContext.Provider value={{
      jwtToken: jwtToken,
      userEmail: userEmail,
      userData: userData,
      userUUID: userUUID,
      pacienteUUID: pacienteUUID,
      login: login,
      logout: logout,
      setPacienteUUID: setPacienteUUID
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de un AuthProvider');
  return context;
};
