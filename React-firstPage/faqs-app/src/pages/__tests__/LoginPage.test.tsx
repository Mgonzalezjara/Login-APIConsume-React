import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from '../LoginPage';
import { AuthContext } from '../../context/authContext.tsx';

// ✅ Mock del contexto para simular login
const mockLogin = vi.fn();

const renderWithAuth = () => {
  return render(
    <AuthContext.Provider
      value={{
        jwtToken: null,
        userEmail: null,
        userData: null,
        userUUID: null,
        pacienteUUID: null,
        login: mockLogin,
        logout: vi.fn(),
        setPacienteUUID: vi.fn(),
      }}
    >
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    </AuthContext.Provider>
  );
};

describe('LoginPage', () => {
  test('renderiza inputs y botón correctamente', () => {
    renderWithAuth();

    expect(screen.getByPlaceholderText('Correo')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Contraseña')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  test('permite escribir email y contraseña y llama a login', async () => {
    renderWithAuth();

    const emailInput = screen.getByPlaceholderText('Correo');
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const loginButton = screen.getByRole('button', { name: /login/i });

    // Simular escribir email y contraseña
    fireEvent.change(emailInput, { target: { value: 'paciente@strapi.com' } });
    fireEvent.change(passwordInput, { target: { value: '123456' } });

    // Click en login
    fireEvent.click(loginButton);

    // Verificar que login fue llamado con los datos correctos
    expect(mockLogin).toHaveBeenCalledWith('paciente@strapi.com', '123456');
  });
});
