

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registro-form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;


        if (nombre.length < 3) {
            alert("El nombre debe tener al menos 3 caracteres.");
            return;
        }

        if (password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }


        alert(`¡Registro exitoso! 🎉\n\nBienvenido a Sakura, ${nombre}\n\nTe enviaremos un correo de confirmación a ${email}`);

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    });
});