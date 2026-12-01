import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useLogin } from './useLogin';

const LoginHookProbe = () => {
  const { content, fetchData } = useLogin('/api/login', {
    email: 'student@example.com',
    password: 'secret',
  });

  return (
    <>
      <button type="button" onClick={fetchData}>Ingresar</button>
      {content.error && <p role="alert">{content.error}</p>}
    </>
  );
};

describe('useLogin', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    localStorage.clear();
  });

  it('does not save a session when the server rejects the credentials', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('incorrect password'),
    });

    render(<LoginHookProbe />);
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Correo o contraseña incorrectos.'
    );
    expect(localStorage.getItem('id_usuario')).toBeNull();
  });

  it('stores the session only after a successful login response', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(JSON.stringify({
        data: {
          id_usuario: 12,
          nombre_completo: 'Estudiante SimuLearn',
          id_rol: 2,
          email: 'student@example.com',
        },
        token: 'valid-token',
      })),
    });

    render(<LoginHookProbe />);
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    await waitFor(() => {
      expect(localStorage.getItem('id_usuario')).toBe('12');
    });
    expect(localStorage.getItem('token')).toBe('valid-token');
  });
});