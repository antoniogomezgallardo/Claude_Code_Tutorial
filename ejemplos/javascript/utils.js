// Funciones de utilidad
function formatearFecha(fecha) {
    return fecha.toLocaleDateString('es-ES');
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

module.exports = {
    formatearFecha,
    validarEmail
};