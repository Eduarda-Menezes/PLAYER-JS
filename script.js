
let musicas = [
    {titulo: 'My Carnival', artista: 'Everent Almond', src:'musicas/My Carnival - Everet Almond.mp3', img:'imagens/capa_rock.jpg'},
    {titulo: 'Lost', artista: 'Televisions', src:'musicas/Lost - Televisions.mp3', img:'imagens/capa_robo.jpg'},
    {titulo: 'Dance With You', artista: 'Everent Almond', src:'musicas/Dance With You - Everet Almond.mp3', img:'imagens/capa_pop.jpg'},
    {titulo: 'Toys Are Us', artista: 'Blue Deer', src:'musicas/Toys Are Us - Blue Deer Studio.mp3', img:'imagens/capa_toy.jpg'}
];

let indexMusica = 0;
let musica = document.querySelector('audio');
let duracaoMusica = document.querySelector('.fim');
let imagem = document.querySelector('img');
let nomeMusica = document.querySelector('.descricao h2');
let nomeArtista = document.querySelector('.descricao i');
const ponto = document.querySelector('.ponto');

// Eventos
document.querySelector('.botao-play').addEventListener('click', tocarMusica);
document.querySelector('.botao-pause').addEventListener('click', pausarMusica);

musica.addEventListener('timeupdate', atualizarBarra);

musica.addEventListener('loadedmetadata', () => {
    duracaoMusica.textContent = segundosParaMinutos(Math.floor(musica.duration));
});

document.querySelector('.anterior').addEventListener('click', () => {
    indexMusica--;

    if (indexMusica < 0) {
        indexMusica = musicas.length - 1;
    }

    renderizarMusicas(indexMusica);
});

document.querySelector('.proximo').addEventListener('click', () => {
    indexMusica++;

    if (indexMusica >= musicas.length) {
        indexMusica = 0;
    }

    renderizarMusicas(indexMusica);
});

// Funções
function tocarMusica() {
    musica.play();

    document.querySelector('.botao-pause').style.display = 'block';
    document.querySelector('.botao-play').style.display = 'none';
}

function pausarMusica() {
    musica.pause();

    document.querySelector('.botao-pause').style.display = 'none';
    document.querySelector('.botao-play').style.display = 'block';
}

function atualizarBarra() {
    let barra = document.querySelector('progress');

    if (!musica.duration) return;

    let progresso = (musica.currentTime / musica.duration) * 100;

    barra.value = progresso;

    // Atualiza a posição da bolinha
    ponto.style.left = `${progresso}%`;

    let tempoDecorrido = document.querySelector('.inicio');

    tempoDecorrido.textContent = segundosParaMinutos(Math.floor(musica.currentTime));
}

function segundosParaMinutos(segundos) {
    let campoMinuto = Math.floor(segundos / 60);
    let campoSegundos = segundos % 60;

    if (campoSegundos < 10) {
        campoSegundos = '0' + campoSegundos;
    }

    return campoMinuto + ':' + campoSegundos;
}

function renderizarMusicas(index) {
    musica.src = musicas[index].src;

    musica.load();

    nomeMusica.textContent = musicas[index].titulo;
    nomeArtista.textContent = musicas[index].artista;
    imagem.src = musicas[index].img;

    document.querySelector('.inicio').textContent = '0:00';
    duracaoMusica.textContent = '0:00';

    // Reinicia a barra e a bolinha
    document.querySelector('progress').value = 0;
    ponto.style.left = '0%';

    musica.play();

    document.querySelector('.botao-pause').style.display = 'block';
    document.querySelector('.botao-play').style.display = 'none';
}
