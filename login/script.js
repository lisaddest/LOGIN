document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-login');
    const mensajeError = document.getElementById('mensaje-error');
    const usuarioValido = "admin";
    const claveValida = "12345";

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();

        const usuarioInput = document.getElementById('usuario').value;
        const claveInput = document.getElementById('clave').value;

        if (usuarioInput === usuarioValido && claveInput === claveValida) {
            alert('Haz accedido exitosamente');
        } else {
            mensajeError.textContent = 'Usuario o contraseña incorrectos.';
            mensajeError.style.display = 'block';
        }
    });
});