import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, useLogin } from '../../../hooks';
import './LoginForm.css';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { form, onFormUpdate } = useForm({ email: '', password: '' });
  const { content, fetchData } = useLogin('http://localhost:3001/api/login', form);
  const [validationMessage, setValidationMessage] = useState('');

  const login = async (event) => {
    event.preventDefault();
    setValidationMessage('');

    if (!form.email.trim() || !form.password) {
      setValidationMessage('Completa tu correo electrónico y contraseña.');
      return;
    }

    if (!event.currentTarget.elements.email.checkValidity()) {
      setValidationMessage('Ingresa un correo electrónico válido.');
      return;
    }

    const success = await fetchData();
    if (success) {
      navigate('/clases');
    }
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-card__intro">
          <span className="login-card__eyebrow">Bienvenido de nuevo</span>
          <h1 id="login-title">Inicia sesión</h1>
          <p>Ingresa a tu espacio de aprendizaje en SimuLearn.</p>
        </div>

        <form className="login-form" onSubmit={login} noValidate>
          <div className="login-form__field">
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              type="email"
              name="email"
              id="login-email"
              autoComplete="email"
              placeholder="nombre@ejemplo.com"
              value={form.email}
              onChange={onFormUpdate}
              required
            />
          </div>
          <div className="login-form__field">
            <label htmlFor="login-password">Contraseña</label>
            <input
              type="password"
              name="password"
              id="login-password"
              autoComplete="current-password"
              placeholder="Escribe tu contraseña"
              value={form.password}
              onChange={onFormUpdate}
              required
            />
          </div>

          {(validationMessage || content.hasError) && (
            <p className="login-message" role="alert">
              {validationMessage || content.error}
            </p>
          )}

          <button className="login-submit" type="submit" disabled={content.isLoading}>
            {content.isLoading ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>

        <p className="login-card__register">
          ¿No tienes una cuenta? <Link to="/registro">Crear cuenta</Link>
        </p>
      </section>
    </main>
  );
};

