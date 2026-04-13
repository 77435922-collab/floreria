

let intentosRestantes = 3; 


function validarLogin(event) {
    event.preventDefault(); 

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginButton = document.querySelector('.login-button');

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

  
    const emailCorrecto = "admin@sakura.com";
    const passwordCorrecta = "sakura123";


    if (email === "" || password === "") {
        mostrarError("Por favor, completa todos los campos.");
        return;
    }


    while (intentosRestantes > 0) {
        
        if (email === emailCorrecto && password === passwordCorrecta) {
       
            alert("¡Bienvenido a Sakura! 🌸");
            window.location.href = "index.html"; // Redirige a la página principal
            return;
        } 
        else {
            
            intentosRestantes--;

            if (intentosRestantes > 0) {
                mostrarError(`Credenciales incorrectas. Te quedan ${intentosRestantes} intento(s).`);
            } else {
              
                mostrarError("Has agotado tus 3 intentos. El formulario ha sido bloqueado por seguridad.");
                
               
                emailInput.disabled = true;
                passwordInput.disabled = true;
                loginButton.disabled = true;
                loginButton.textContent = "Acceso Bloqueado";
                loginButton.style.backgroundColor = "#ccc";
            }
            return; 
        }
    }
}


function mostrarError(mensaje) {
   
    let errorDiv = document.getElementById('error-message');
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = 'error-message';
        errorDiv.style.color = '#ff4d6d';
        errorDiv.style.marginTop = '15px';
        errorDiv.style.fontWeight = 'bold';
        errorDiv.style.textAlign = 'center';
        
        const form = document.querySelector('.login-form');
        form.appendChild(errorDiv);
    }
    
    errorDiv.textContent = mensaje;
}


document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.querySelector('.login-form');
    if (formulario) {
        formulario.addEventListener('submit', validarLogin);
    }
});