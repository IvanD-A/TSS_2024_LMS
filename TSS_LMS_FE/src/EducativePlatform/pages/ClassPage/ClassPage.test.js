import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ClassPage } from './ClassPage';

describe('ClassPage', () => {
  it('redirects to login without reloading when there is no user session', async () => {
    localStorage.clear();
    const originalFetch = global.fetch;
    global.fetch = jest.fn();

    render(
      <MemoryRouter initialEntries={['/clases']}>
        <Routes>
          <Route path="/clases" element={<ClassPage />} />
          <Route path="/inicio-sesion" element={<p>Iniciar sesión</p>} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText('Iniciar sesión')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
    global.fetch = originalFetch;
  });
});