import { useState } from 'react';

export const useLogin = (url = '', body = {}) => {
  const [content, setContent] = useState({
    data: {},
    isLoading: false,
    hasError: false,
    error: '',
  });

  const fetchData = async () => {
    setContent((current) => ({
      ...current,
      isLoading: true,
      hasError: false,
      error: '',
    }));

    try {
      if (!url) {
        throw new Error('No se pudo iniciar sesión. Inténtalo nuevamente.');
      }

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      const responseText = await response.text();
      let result;

      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch {
        result = responseText;
      }

      if (!response.ok) {
        throw new Error(
          response.status >= 500
            ? 'Ocurrió un error al iniciar sesión. Inténtalo más tarde.'
            : 'No se pudo iniciar sesión. Revisa tus datos e inténtalo nuevamente.'
        );
      }

      if (!result?.data?.id_usuario || !result?.token) {
        throw new Error('Correo o contraseña incorrectos.');
      }

      localStorage.setItem('id_usuario', result.data.id_usuario);
      localStorage.setItem('nombre_completo', result.data.nombre_completo || '');
      localStorage.setItem('id_rol', result.data.id_rol);
      localStorage.setItem('email', result.data.email || '');
      localStorage.setItem('token', result.token);
      setContent({ data: result, isLoading: false, hasError: false, error: '' });
      return true;
    } catch (error) {
      setContent({
        data: {},
        isLoading: false,
        hasError: true,
        error: error.message || 'No se pudo conectar con el servidor.',
      });
      return false;
    }
  };

  return { content, fetchData };
};
