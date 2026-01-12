// -------------------- Sesión --------------------
function cerrarSesion() {
    alert("Sesión cerrada");
    localStorage.removeItem("usuario");
    window.location.href = "../index.html";
}

// -------------------- Reinicio --------------------
function reiniciarApp() {
    document.getElementById("modal-reinicio").style.display = "flex";
}

function cerrarModal() {
    document.getElementById("modal-reinicio").style.display = "none";
}

function confirmarReinicio() {
    document.getElementById("domicilios").innerHTML = "";
    document.getElementById("form-domicilio").reset();
    cerrarModal();
    alert("Programa reiniciado");
}

// -------------------- Registro de domicilios --------------------
document.getElementById("form-domicilio").addEventListener("submit", async (e) => {
    e.preventDefault();

    const cliente = document.getElementById("cliente").value.trim();
    const valor = document.getElementById("valor").value.trim();
    const metodo = document.getElementById("metodo_pago").value;

    if (!cliente || !valor) {
        alert("Por favor ingresa cliente y valor");
        return;
    }

    const ahora = new Date();
    const fechaHora = ahora.toLocaleString("es-CO", {
        dateStyle: "short",
        timeStyle: "short"
    });

    const usuario = localStorage.getItem("usuario") || "Invitado";

    try {
        const res = await fetch("http://localhost:5000/api/domicilios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cliente, valor, metodo, fechaHora, usuario })
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `Error HTTP ${res.status}`);
        }

        await cargarDomicilios();
        e.target.reset();
    } catch (err) {
        console.error("❌ Error al guardar:", err.message);
        alert("No se pudo guardar en la base de datos");
    }
});

// -------------------- Mostrar domicilios --------------------
async function cargarDomicilios() {
    try {
        const res = await fetch("http://localhost:5000/api/domicilios");

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `Error HTTP ${res.status}`);
        }

        const domicilios = await res.json();

        const lista = document.getElementById("domicilios");
        lista.innerHTML = "";

        domicilios.forEach(d => {
            const item = document.createElement("li");
            item.innerHTML = `
                <span>${d.cliente}</span>
                <span>$${d.valor}</span>
                <span>${d.metodo}</span>
                <span style="color:#555; font-size:0.9rem;">${d.fechaHora}</span>
            `;
            lista.appendChild(item);
        });
    } catch (err) {
        console.error("❌ Error al cargar:", err.message);
        alert("No se pudo cargar la lista desde la base de datos");
    }
}

// -------------------- Inicialización --------------------
window.addEventListener("DOMContentLoaded", () => {
    cargarDomicilios();

    const usuario = localStorage.getItem("usuario") || "Invitado";
    const usuarioSpan = document.getElementById("usuario-nombre");
    if (usuarioSpan) usuarioSpan.textContent = usuario;
});