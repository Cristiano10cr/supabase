// src/login.js
import { supabase } from './supabase.js';
import { mostrarRegistro } from './register.js'; // Para ir al registro

export function mostrarLogin() {
  // Verificar si existe el contenedor principal, y crearlo si no existe
  let app = document.getElementById('app');
  if (!app) {
    app = document.createElement('div');
    app.id = 'app';
    document.body.appendChild(app);
  }

  // Estructura del login
  app.innerHTML = `
    <section style="max-width:400px;margin:auto;text-align:center;padding:20px;">
      <h2>🔐 Iniciar Sesión</h2>
      <form id="login-form" style="display:flex;flex-direction:column;gap:10px;">
        <input type="email" name="correo" placeholder="Correo" required />
        <input type="password" name="password" placeholder="Contraseña" required />
        <button type="submit">Ingresar</button>
      </form>
      <p id="error" style="color:red;"></p>
      <button id="ir-registro">Crear cuenta</button>
    </section>
  `;

  const form = document.getElementById('login-form');
  const errorMsg = document.getElementById('error');
  const irRegistro = document.getElementById('ir-registro');

  // Ir al registro
  irRegistro.addEventListener('click', () => {
    mostrarRegistro();
  });

  // Enviar login
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.textContent = '';

    const correo = form.correo.value.trim();
    const password = form.password.value.trim();

    if (!correo || !password) {
      errorMsg.textContent = 'Por favor completa todos los campos.';
      return;
    }

    // 🔐 Iniciar sesión en Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: password,
    });

    if (error) {
      errorMsg.textContent = '❌ Error al iniciar sesión: ' + error.message;
      return;
    }

    // ✅ Usuario autenticado correctamente
    const usuario = data.user;
    console.log('Usuario logueado:', usuario);
    alert('✅ Inicio de sesión exitoso.');
  });
}
