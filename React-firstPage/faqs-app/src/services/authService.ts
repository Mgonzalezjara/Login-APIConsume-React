const API_URL = 'https://api.practicaenlinea.cl/api';

export interface LoginResponse {
  jwt: string;
  user: {
    email: string;
    confirmed: boolean;
    profesional?: { uuid?: string };
    paciente?: { uuid?: string };
  };
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/local?populate=*`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: email, password }),
  });

  if (!response.ok) throw new Error('Credenciales inválidas');
  const data: LoginResponse = await response.json();
  if (!data.user.confirmed) throw new Error('Cuenta no confirmada');
  return data;
}

export async function fetchUserData(jwt: string) {
  const response = await fetch(`${API_URL}/users/me?populate=*`, {
    headers: { Authorization: `Bearer ${jwt}` },
  });

  if (!response.ok) throw new Error('Error al obtener datos de usuario');
  return await response.json();
}
