let amigos = []; 
let amigosDisponibles = [];

function agregarAmigo() {
    const amigoInput = document.getElementById('amigo');
    const nombre = amigoInput.value.trim();
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Validar que el nombre no esté vacío
    if (nombre === '') {
        alert('Por favor, ingresa un nombre para añadir.');
        return;
    }

    // Agregar el nombre a las listas
    amigos.push(nombre);
    amigosDisponibles.push(nombre);

    // Crear un nuevo elemento de lista (<li>) para el nombre
    const li = document.createElement('li');
    li.textContent = nombre;
    li.classList.add('amigo-item'); 
    
    // Añadir el nuevo elemento a la lista en el HTML
    listaAmigos.appendChild(li);

    // Limpiar el input para el próximo nombre
    amigoInput.value = '';
    amigoInput.focus(); 
}

function sortearAmigo() {
    const resultadoLista = document.getElementById('resultado');

    resultadoLista.innerHTML = '';
    resultadoLista.style.color = '#28a745'; 
    // Aseguramos el color para los resultados

    // 1. Alerta si no hay al menos 3 nombres
    if (amigos.length < 3) {
        alert('Se necesitan al menos 3 amigos para realizar el sorteo.');
        return;
    }

    // 2. Sorteamos un nombre sin que se repita
    if (amigosDisponibles.length > 0) {
        const indiceAleatorio = Math.floor(Math.random() * amigosDisponibles.length);
        const nombreSorteado = amigosDisponibles[indiceAleatorio];

        // Eliminar el nombre sorteado de la lista disponible
        amigosDisponibles.splice(indiceAleatorio, 1);

        // Muestra el nombre sorteado en la pantalla
        resultadoLista.textContent = `¡El nombre sorteado es: ${nombreSorteado}!`;
        
    } else {
        // 3. Alerta de fin de juego cuando no quedan nombres
        alert('Fin de juego. Todos los nombres han sido sorteados.');
        resultadoLista.textContent = 'Fin de juego';
        resultadoLista.style.color = '#dc3545';
    }
}

function actualizarLista() {
    // Limpiamos los arrays
    amigos = [];
    amigosDisponibles = [];

    // Limpiamos las listas en el HTML
    const listaAmigos = document.getElementById('listaAmigos');
    const resultadoLista = document.getElementById('resultado');

    listaAmigos.innerHTML = '';
    resultadoLista.innerHTML = '';
}