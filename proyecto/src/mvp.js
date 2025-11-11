// src/user.js
import { supabase } from "./supabase.js";

export async function mostrarUser() {
  // Verificar si existe el contenedor principal y crearlo si no
  let app = document.getElementById("app");
  if (!app) {
    app = document.createElement("div");
    app.id = "app";
    document.body.appendChild(app);
  }

  app.innerHTML = `
    <section style="max-width:400px;margin:auto;text-align:center;padding:20px;">
      <h2>👤 Perfil del Estudiante</h2>
      <form id="user-form" style="display:flex;flex-direction:column;gap:10px;">
        <label>Nombre</label>
        <input type="text" id="nombre" required />

        <label>Correo (solo lectura)</label>
        <input type="email" id="correo" disabled />

        <label>Teléfono</label>
        <input type="text" id="telefono" />

        <button type="submit">Actualizar datos</button>
      </form>
      <p id="mensaje" style="margin-top:10px;color:#333;"></p>
    </section>
  `;

  const form = document.getElementById("user-form");
  const mensaje = document.getElementById("mensaje");

  // 🔹 Obtener usuario actual autenticado
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  // Si no hay usuario logueado
  if (userError || !user) {
    app.innerHTML = `<p style="color:red;text-align:center;">⚠ Debes iniciar sesión para ver tu perfil.</p>`;
    return;
  }

  const correo = user.email;

  // 🔹 Cargar datos del estudiante
  const { data, error } = await supabase
    .from("estudiantes")
    .select("*")
    .eq("correo", correo)
    .single();

  if (error) {
    mensaje.textContent = "❌ Error cargando datos: " + error.message;
    mensaje.style.color = "red";
    return;
  }

  // Rellenar los campos del formulario
  document.getElementById("nombre").value = data.nombre || "";
  document.getElementById("correo").value = data.correo || "";
  document.getElementById("telefono").value = data.telefono || "";

  // 🔹 Actualizar datos del estudiante
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    const { error: updateError } = await supabase
      .from("estudiantes")
      .update({ nombre, telefono })
      .eq("correo", correo);

    if (updateError) {
      mensaje.textContent = "❌ Error al actualizar: " + updateError.message;
      mensaje.style.color = "red";
    } else {
      mensaje.textContent = "✅ Datos actualizados correctamente";
      mensaje.style.color = "green";
    }
  });
}
