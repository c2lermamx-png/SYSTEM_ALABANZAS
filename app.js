// Data (puedes editar libremente)
const DATA = {
  "moments": [
    {
      "id": "entrada",
      "title": "Entrada",
      "songs": [
        {
          "id": "que-alegria-es-venir",
          "title": "Que alegría es venir"
        },
        {
          "id": "venimos-hoy-a-tu-altar",
          "title": "Venimos hoy a tu altar"
        },
        {
          "id": "vienen-con-alegria",
          "title": "Vienen con alegría"
        },
        {
          "id": "hoy-jesus",
          "title": "Hoy Jesús"
        }
      ]
    },
    {
      "id": "senor-ten-piedad",
      "title": "Señor ten piedad",
      "songs": [
        {
          "id": "soy-pecador",
          "title": "Soy pecador"
        },
        {
          "id": "popular-stp",
          "title": "Popular"
        },
        {
          "id": "rapidito-stp",
          "title": "Rapidito"
        },
        {
          "id": "ritmico-stp",
          "title": "Rítmico"
        }
      ]
    },
    {
      "id": "gloria",
      "title": "Gloria",
      "songs": [
        {
          "id": "de-mejia",
          "title": "De Mejía"
        },
        {
          "id": "ritmico-gloria",
          "title": "Rítmico"
        },
        {
          "id": "de-re",
          "title": "De re"
        },
        {
          "id": "popular-gloria",
          "title": "Popular"
        }
      ]
    },
    {
      "id": "aleluya",
      "title": "Aleluya",
      "songs": [
        {
          "id": "al-senor-mientras-viva",
          "title": "Al señor mientras viva"
        },
        {
          "id": "mi-canto-es-de-alegria",
          "title": "Mi canto es de alegría"
        },
        {
          "id": "juvenil-aleluya",
          "title": "Juvenil"
        },
        {
          "id": "aleluya-gloria-aleluya",
          "title": "Aleluya Gloria Aleluya"
        }
      ]
    },
    {
      "id": "ofertorio",
      "title": "Ofertorio",
      "songs": [
        {
          "id": "hemos-entregado",
          "title": "Hemos entregado"
        },
        {
          "id": "te-presentamos-el-vino-y-el-pan",
          "title": "Te presentamos el vino y el pan"
        },
        {
          "id": "esto-que-te-doy",
          "title": "Esto que te doy"
        },
        {
          "id": "con-estas-ofrendas",
          "title": "Con estas ofrendas"
        }
      ]
    },
    {
      "id": "santo",
      "title": "Santo",
      "songs": [
        {
          "id": "popular-santo",
          "title": "Popular"
        },
        {
          "id": "solemne-bm",
          "title": "Solemne Bm"
        },
        {
          "id": "bajeo",
          "title": "Bajeo"
        },
        {
          "id": "a-voces",
          "title": "A voces"
        }
      ]
    },
    {
      "id": "cordero",
      "title": "Cordero",
      "songs": [
        {
          "id": "de-poncho",
          "title": "De Poncho"
        },
        {
          "id": "rapidito-cordero",
          "title": "Rapidito"
        },
        {
          "id": "de-do",
          "title": "De do"
        },
        {
          "id": "de-las-madrinas",
          "title": "De las madrinas"
        }
      ]
    },
    {
      "id": "salida",
      "title": "Salida",
      "songs": [
        {
          "id": "que-calle-la-vida",
          "title": "Que calle la vida"
        },
        {
          "id": "hoy-en-oracion",
          "title": "Hoy en oración"
        },
        {
          "id": "andando-de-tu-mano",
          "title": "Andando de tu mano"
        },
        {
          "id": "alma-misionera",
          "title": "Alma misionera"
        }
      ]
    }
  ]
};

const elHome = document.getElementById('home');
const elSongs = document.getElementById('songs');
const elViewer = document.getElementById('viewer');
const elMoments = document.getElementById('moments');
const elSongList = document.getElementById('songList');
const elMomentTitle = document.getElementById('momentTitle');
const elSongImg = document.getElementById('songImg');
const elSongCaption = document.getElementById('songCaption');
const backHome = document.getElementById('backHome');
const backHome2 = document.getElementById('backHome2');
const backSongs = document.getElementById('backSongs');
const search = document.getElementById('search');

function show(section){
  [elHome, elSongs, elViewer].forEach(s => s.classList.add('hide'));
  section.classList.remove('hide');
  window.scrollTo({top:0, behavior:'smooth'});
}

function renderMoments() {
  elMoments.innerHTML = '';
  DATA.moments.forEach(m => {
    const card = document.createElement('div');
    card.className = 'card';
    const h3 = document.createElement('h3');
    h3.textContent = m.title;
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = 'Ver cantos (' + m.songs.length + ')';
    btn.addEventListener('click', () => openMoment(m.id));
    card.appendChild(h3);
    card.appendChild(btn);
    elMoments.appendChild(card);
  });
}

function openMoment(id){
  const m = DATA.moments.find(x => x.id === id);
  if(!m) return;
  elMomentTitle.textContent = 'Momento: ' + m.title;
  elSongList.innerHTML = '';
  m.songs.forEach(s => {
    const item = document.createElement('div');
    item.className = 'song';
    item.textContent = s.title;
    item.addEventListener('click', () => openSong(m, s));
    elSongList.appendChild(item);
  });
  show(elSongs);
}

function openSong(m, s){
  elSongImg.src = 'songs/' + s.id + '.png';
  elSongCaption.textContent = m.title + ' • ' + s.title + '  —  (Reemplaza la imagen en /songs/' + s.id + '.png con tu partitura/letra con acordes)';
  show(elViewer);
}

backHome.addEventListener('click', () => show(elHome));
backHome2.addEventListener('click', () => show(elHome));
backSongs.addEventListener('click', () => show(elSongs));

search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  if(!q) return renderMoments();
  // Buscar cantos que contengan el texto
  const hits = [];
  DATA.moments.forEach(m => {
    m.songs.forEach(s => {
      const hay = (m.title + ' ' + s.title).toLowerCase();
      if(hay.includes(q)) hits.push({ m, s });
    });
  });
  elMoments.innerHTML = '';
  const card = document.createElement('div');
  card.className = 'card';
  const h3 = document.createElement('h3');
  h3.textContent = 'Resultados de búsqueda';
  card.appendChild(h3);
  const list = document.createElement('div');
  list.className = 'list';
  hits.forEach(({m, s}) => {
    const item = document.createElement('div');
    item.className = 'song';
    item.textContent = m.title + ' • ' + s.title;
    item.addEventListener('click', () => openSong(m, s));
    list.appendChild(item);
  });
  if(hits.length === 0){
    const p = document.createElement('div');
    p.className = 'muted';
    p.textContent = 'Sin resultados';
    list.appendChild(p);
  }
  card.appendChild(list);
  elMoments.appendChild(card);
});

renderMoments();
