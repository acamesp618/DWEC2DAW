// Variables globales de estado
let todasLasFotos = [];
let fotosAlbumActual = [];
let paginaActual = 1;
const FOTOS_POR_PAGINA = 3;

// Referencias al DOM
const selectAlbum = document.getElementById('selectAlbum');
const galeria = document.getElementById('galeria');
const infoPagina = document.getElementById('infoPagina');
const btnAnterior = document.getElementById('btnAnterior');
const btnSiguiente = document.getElementById('btnSiguiente');

// 1. Carga inicial de datos (Única llamada al servidor)
document.addEventListener('DOMContentLoaded', () => {
  fetch('https://jsonplaceholder.typicode.com/photos')
    .then((respuesta) => respuesta.json())
    .then((datos) => {
      todasLasFotos = datos;
      rellenarSelectAlbumes();
      seleccionarAlbum(1);
    })
    .catch((error) => console.error('Error al cargar los datos:', error));
});

// 2. Eventos de usuario
selectAlbum.addEventListener('change', (evento) => {
  const idSeleccionado = Number(evento.target.value);
  seleccionarAlbum(idSeleccionado);
});

btnAnterior.addEventListener('click', () => {
  if (paginaActual > 1) {
    paginaActual--;
    pintarGaleria();
  }
});

btnSiguiente.addEventListener('click', () => {
  const totalPaginas = Math.ceil(fotosAlbumActual.length / FOTOS_POR_PAGINA);
  if (paginaActual < totalPaginas) {
    paginaActual++;
    pintarGaleria();
  }
});

// 3. Funciones de lógica y pintado
function rellenarSelectAlbumes() {
  const idsUnicos = [...new Set(todasLasFotos.map((foto) => foto.albumId))];
  selectAlbum.innerHTML = '';

  idsUnicos.forEach((id) => {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = `Álbum ${id}`;
    selectAlbum.appendChild(option);
  });
}

function seleccionarAlbum(albumId) {
  fotosAlbumActual = todasLasFotos.filter((foto) => foto.albumId === albumId);
  paginaActual = 1;
  pintarGaleria();
}

function pintarGaleria() {
  galeria.innerHTML = '';

  const inicio = (paginaActual - 1) * FOTOS_POR_PAGINA;
  const fin = inicio + FOTOS_POR_PAGINA;
  const fotosDeEstaPagina = fotosAlbumActual.slice(inicio, fin);

  fotosDeEstaPagina.forEach((foto) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';
    tarjeta.innerHTML = `
            <img src="https://picsum.photos/id/${foto.id}/300/200" alt="${foto.title}">
            <p>${foto.title}</p>
        `;
    galeria.appendChild(tarjeta);
  });

  const totalPaginas = Math.ceil(fotosAlbumActual.length / FOTOS_POR_PAGINA);
  infoPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;

  // Control de navegación no circular
  btnAnterior.disabled = paginaActual === 1;
  btnSiguiente.disabled = paginaActual === totalPaginas;
}
