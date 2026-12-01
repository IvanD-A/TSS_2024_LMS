import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  it('shows a message and stays on the form when submitted empty', async () => {
    const originalFetch = global.fetch;
    global.fetch = jest.fn();

    render(
      <MemoryRouter initialEntries={['/inicio-sesion']}>
        <Routes>
          <Route path="/inicio-sesion" element={<LoginForm />} />
          <Route path="/clases" element={<p>Clases</p>} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.submit(screen.getByRole('button', { name: 'Ingresar' }).closest('form'));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Completa tu correo electrónico y contraseña.'
    );
    expect(screen.queryByText('Clases')).not.toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
    global.fetch = originalFetch;
  });
});