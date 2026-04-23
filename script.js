function mostrarInfo() {
    alert("💙 ¡Gracias por tu interés, ELF! 💙\nContáctanos para más noticias, conciertos y contenido exclusivo de Super Junior.\nTwitter: @SuperJunior | #SuperJuniorLegends");
}

// Agregar un efecto extra al hacer clic en cualquier miembro
document.addEventListener('DOMContentLoaded', function() {
    const miembros = document.querySelectorAll('.card-miembro');
    miembros.forEach(miembro => {
        miembro.addEventListener('click', function() {
            alert(`💙 ¡Siempre con ${this.innerText} de Super Junior! 💙`);
        });
    });
});