function mostrarRegistro() {
    document.getElementById('login-box').classList.add('oculto');
    document.getElementById('register-box').classList.remove('oculto');
}

function mostrarLogin() {
    document.getElementById('register-box').classList.add('oculto');
    document.getElementById('login-box').classList.remove('oculto');
}

// Función para mostrar mensajes en el cuadro con fade (solo para login/errores)
function mostrarMensaje(texto, tipo = 'exito', autoHide = true) {
    const mensajeDiv = document.getElementById('mensaje');
    mensajeDiv.textContent = texto;
    mensajeDiv.className = tipo === 'exito' ? 'mensaje-exito visible' : 'mensaje-error visible';

    if (autoHide) {
        // Ocultar automáticamente después de 4 segundos con fade-out
        setTimeout(() => {
            mensajeDiv.classList.remove('visible');
        }, 4000);
    }
}

// Capturamos el formulario de login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const correo = document.getElementById('login-correo').value;
    const contraseña = document.getElementById('login-contraseña').value;

    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, contraseña })
        });

        const data = await response.json();

        if (response.ok) {
            // Mostrar mensaje de éxito
            mostrarMensaje('✅ ' + (data.mensaje || 'Inicio de sesión exitoso'), 'exito');

            // Redirigir a la app
            window.location.href = 'app/app.html';
        } else {
            mostrarMensaje('❌ ' + (data.error || 'Error en inicio de sesión'), 'error');
        } {
            mostrarMensaje('❌ ' + (data.error || 'Error en inicio de sesión'), 'error');
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión con el servidor', 'error');
        console.error(error);
    }
});

// Capturamos el formulario de registro
const registerForm = document.getElementById('register-form');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('reg-nombre').value;
    const correo = document.getElementById('reg-correo').value;
    const contraseña = document.getElementById('reg-contraseña').value;

    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, correo, contraseña })
        });

        const data = await response.json();

        if (response.ok) {
            // Mostrar alerta simple de éxito
            alert('✅ Registro exitoso: ' + (data.mensaje || 'Usuario creado correctamente'));

            // Redirigir a la app directamente después del registro
            window.location.href = 'app/app.html';
        } else {
            mostrarMensaje('❌ ' + (data.error || 'Error en registro'), 'error');
        } {
            mostrarMensaje('❌ ' + (data.error || 'Error en registro'), 'error');
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión con el servidor', 'error');
        console.error(error);
    }
});


