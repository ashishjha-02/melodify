/* ============================================================
   MELODIFY – script.js
   Fully functional music streaming app with:
   - Complete music player (play, pause, skip, seek, volume)
   - Search with live filtering
   - Like/favorite system (localStorage)
   - Recently played history
   - Playlist creation
   - Keyboard shortcuts
   - Toast notifications
   - Dynamic sections
============================================================ */

'use strict';

/* ============================================================
   DATA — 12 demo songs using royalty-free sources
============================================================ */
const SONGS = [
  {
    id: 1,
    title: 'Drift Away',
    artist: 'Oceanic Waves',
    album: 'Horizon',
    duration: '3:24',
    durationSec: 204,
    genre: 'Chill',
    cover: 'https://picsum.photos/seed/song1/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'Neon Pulse',
    artist: 'Synthetix',
    album: 'Electric Dreams',
    duration: '4:12',
    durationSec: 252,
    genre: 'Electronic',
    cover: 'https://picsum.photos/seed/song2/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'Morning Haze',
    artist: 'Aurora Fields',
    album: 'Sunrise',
    duration: '3:58',
    durationSec: 238,
    genre: 'Ambient',
    cover: 'https://picsum.photos/seed/song3/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: 4,
    title: 'City Lights',
    artist: 'Urban Echo',
    album: 'Concrete Jungle',
    duration: '3:41',
    durationSec: 221,
    genre: 'Lofi',
    cover: 'https://picsum.photos/seed/song4/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
  {
    id: 5,
    title: 'Fire & Rain',
    artist: 'The Embers',
    album: 'Wildfire',
    duration: '4:33',
    durationSec: 273,
    genre: 'Indie',
    cover: 'https://picsum.photos/seed/song5/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  },
  {
    id: 6,
    title: 'Stargazer',
    artist: 'Cosmos Trip',
    album: 'Infinite',
    duration: '5:01',
    durationSec: 301,
    genre: 'Dream Pop',
    cover: 'https://picsum.photos/seed/song6/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  },
  {
    id: 7,
    title: 'Velvet Underground',
    artist: 'Deep Groove',
    album: 'Soul Sessions',
    duration: '3:17',
    durationSec: 197,
    genre: 'Soul',
    cover: 'https://picsum.photos/seed/song7/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  },
  {
    id: 8,
    title: 'Arctic Storm',
    artist: 'Frostbyte',
    album: 'Frozen',
    duration: '4:44',
    durationSec: 284,
    genre: 'Electronic',
    cover: 'https://picsum.photos/seed/song8/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  },
  {
    id: 9,
    title: 'Golden Hour',
    artist: 'Sun Dial',
    album: 'Warmth',
    duration: '3:52',
    durationSec: 232,
    genre: 'Chill',
    cover: 'https://picsum.photos/seed/song9/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
  },
  {
    id: 10,
    title: 'Desert Wind',
    artist: 'Sahara Sound',
    album: 'Sands of Time',
    duration: '4:08',
    durationSec: 248,
    genre: 'World',
    cover: 'https://picsum.photos/seed/song10/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  },
  {
    id: 11,
    title: 'Midnight Jazz',
    artist: 'Blue Note Collective',
    album: 'Late Hours',
    duration: '5:22',
    durationSec: 322,
    genre: 'Jazz',
    cover: 'https://picsum.photos/seed/song11/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
  },
  {
    id: 12,
    title: 'Pixel Dreams',
    artist: 'Retro Wave',
    album: '8-Bit Future',
    duration: '3:35',
    durationSec: 215,
    genre: 'Electronic',
    cover: 'https://picsum.photos/seed/song12/300/300',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  },
];

/* ============================================================
   ARTISTS DATA
============================================================ */
const ARTISTS = [
  { id: 1, name: 'Oceanic Waves',       img: 'https://picsum.photos/seed/artist1/200/200', followers: '1.2M' },
  { id: 2, name: 'Synthetix',           img: 'https://picsum.photos/seed/artist2/200/200', followers: '3.8M' },
  { id: 3, name: 'Aurora Fields',       img: 'https://picsum.photos/seed/artist3/200/200', followers: '890K' },
  { id: 4, name: 'Urban Echo',          img: 'https://picsum.photos/seed/artist4/200/200', followers: '2.1M' },
  { id: 5, name: 'The Embers',          img: 'https://picsum.photos/seed/artist5/200/200', followers: '4.5M' },
  { id: 6, name: 'Cosmos Trip',         img: 'https://picsum.photos/seed/artist6/200/200', followers: '670K' },
];

/* ============================================================
   PLAYLISTS DATA
============================================================ */
const PLAYLISTS = [
  { id: 1, name: 'Chill Vibes',    cover: 'https://picsum.photos/seed/pl1/300/300', songs: [1,9,3,7],    desc: 'Relax and unwind' },
  { id: 2, name: 'Late Night Mix', cover: 'https://picsum.photos/seed/pl2/300/300', songs: [11,7,4,6],   desc: 'After midnight jams' },
  { id: 3, name: 'Power Hour',     cover: 'https://picsum.photos/seed/pl3/300/300', songs: [2,5,8,12],   desc: 'High energy hits' },
  { id: 4, name: 'Global Beats',   cover: 'https://picsum.photos/seed/pl4/300/300', songs: [10,3,6,1],   desc: 'Around the world' },
  { id: 5, name: 'Deep Focus',     cover: 'https://picsum.photos/seed/pl5/300/300', songs: [3,9,6,11],   desc: 'Perfect for work' },
];

/* ============================================================
   GENRES
============================================================ */
const GENRES = [
  { name: 'Pop',         color: '#c0392b' },
  { name: 'Electronic',  color: '#1a1a6e' },
  { name: 'Chill',       color: '#145a32' },
  { name: 'Indie',       color: '#6c3483' },
  { name: 'Jazz',        color: '#784212' },
  { name: 'Ambient',     color: '#1b4f72' },
  { name: 'Soul',        color: '#922b21' },
  { name: 'Lofi',        color: '#1a5276' },
  { name: 'World',       color: '#117a65' },
  { name: 'Dream Pop',   color: '#5b2c6f' },
];

/* ============================================================
   STATE
============================================================ */
const state = {
  currentSongId:   null,
  isPlaying:       false,
  isShuffle:       false,
  repeatMode:      0, // 0=off, 1=all, 2=one
  isMuted:         false,
  volume:          80,
  currentSection:  'home',
  likedSongs:      [],
  recentlyPlayed:  [],
  userPlaylists:   [],
  queue:           SONGS.map(s => s.id),
  searchQuery:     '',
};

/* ============================================================
   PERSIST HELPERS
============================================================ */
function loadState() {
  try {
    state.likedSongs      = JSON.parse(localStorage.getItem('melodify_likes')    || '[]');
    state.recentlyPlayed  = JSON.parse(localStorage.getItem('melodify_recent')   || '[]');
    state.userPlaylists   = JSON.parse(localStorage.getItem('melodify_lists')    || '[]');
    state.volume          = parseInt(localStorage.getItem('melodify_volume')     || '80');
    const lastSong        = localStorage.getItem('melodify_last_song');
    if (lastSong) state.currentSongId = parseInt(lastSong);
  } catch(e) { /* ignore parse errors */ }
}
function saveState() {
  try {
    localStorage.setItem('melodify_likes',   JSON.stringify(state.likedSongs));
    localStorage.setItem('melodify_recent',  JSON.stringify(state.recentlyPlayed));
    localStorage.setItem('melodify_lists',   JSON.stringify(state.userPlaylists));
    localStorage.setItem('melodify_volume',  String(state.volume));
    if (state.currentSongId) localStorage.setItem('melodify_last_song', String(state.currentSongId));
  } catch(e) {}
}

/* ============================================================
   DOM REFS
============================================================ */
const $ = id => document.getElementById(id);
const audio           = $('audio-player');
const playerCover     = $('player-cover');
const playerTitle     = $('player-title');
const playerArtist    = $('player-artist');
const playPauseBtn    = $('play-pause-btn');
const playIcon        = playPauseBtn.querySelector('.play-icon');
const pauseIcon       = playPauseBtn.querySelector('.pause-icon');
const prevBtn         = $('prev-btn');
const nextBtn         = $('next-btn');
const shuffleBtn      = $('shuffle-btn');
const repeatBtn       = $('repeat-btn');
const progressFill    = $('progress-fill');
const progressThumb   = $('progress-thumb');
const progressWrap    = $('progress-bar-wrap');
const currentTimeEl   = $('current-time');
const totalTimeEl     = $('total-time');
const volumeSlider    = $('volume-slider');
const muteBtn         = $('mute-btn');
const volIcon         = muteBtn.querySelector('.vol-icon');
const muteIconEl      = muteBtn.querySelector('.mute-icon');
const playerLikeBtn   = $('player-like-btn');
const eqAnim          = $('eq-anim');
const toastContainer  = $('toast-container');
const sidebar         = $('sidebar');
const sidebarOverlay  = $('sidebar-overlay');
const hamburgerBtn    = $('hamburger-btn');
const mainContent     = $('main-content');

/* ============================================================
   UTILITIES
============================================================ */
function getSong(id) { return SONGS.find(s => s.id === id); }

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.classList.add('remove');
    setTimeout(() => el.remove(), 350);
  }, 2800);
}

function timeGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 18) return 'Good Afternoon';
  return 'Good Evening';
}

/* ============================================================
   LOADING SCREEN
============================================================ */
function initLoadingScreen() {
  const screen = $('loading-screen');
  const app    = $('app');
  setTimeout(() => {
    screen.classList.add('hide');
    app.classList.remove('app-hidden');
    app.classList.add('app-visible');
    setTimeout(() => screen.remove(), 700);
  }, 1900);
}

/* ============================================================
   SECTION NAVIGATION
============================================================ */
function showSection(name) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  // Show target
  const target = $(`section-${name}`);
  if (target) target.classList.add('active');
  state.currentSection = name;

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === name);
  });

  // Scroll main to top
  mainContent.scrollTo(0, 0);

  // Close mobile sidebar
  closeMobileSidebar();
}

function closeMobileSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('visible');
  hamburgerBtn.classList.remove('open');
}

/* ============================================================
   RECENTLY PLAYED
============================================================ */
function addRecentlyPlayed(songId) {
  state.recentlyPlayed = state.recentlyPlayed.filter(id => id !== songId);
  state.recentlyPlayed.unshift(songId);
  if (state.recentlyPlayed.length > 8) state.recentlyPlayed.pop();
  saveState();
  renderRecentlyPlayed();
}

function renderRecentlyPlayed() {
  const grid = $('recently-played-grid');
  if (!grid) return;
  const ids = state.recentlyPlayed.length > 0
    ? state.recentlyPlayed.slice(0, 6)
    : SONGS.slice(0, 6).map(s => s.id);

  grid.innerHTML = ids.map(id => {
    const song = getSong(id);
    if (!song) return '';
    return `
      <div class="quick-card" data-id="${song.id}">
        <img src="${song.cover}" alt="${song.title}" loading="lazy"/>
        <span>${song.title}</span>
        <button class="qc-play" aria-label="Play ${song.title}">▶</button>
      </div>`;
  }).join('');

  grid.querySelectorAll('.quick-card').forEach(card => {
    card.addEventListener('click', () => playSong(parseInt(card.dataset.id)));
  });
}

/* ============================================================
   HOME RENDERING
============================================================ */
function renderHome() {
  // Greeting
  const greetEl = $('home-greeting');
  if (greetEl) greetEl.textContent = `${timeGreeting()} 👋`;

  // Top bar greeting
  const greetBar = $('greeting');
  if (greetBar) greetBar.textContent = timeGreeting();

  renderRecentlyPlayed();
  renderTrending();
  renderArtists();
  renderFeaturedPlaylists();
  renderAllSongs();
}

function renderTrending() {
  const row = $('trending-row');
  if (!row) return;
  const trending = SONGS.slice(0, 6);
  row.innerHTML = trending.map(song => createMusicCard(song)).join('');
  addCardListeners(row);
}

function createMusicCard(song) {
  const liked = state.likedSongs.includes(song.id);
  return `
    <div class="music-card" data-id="${song.id}">
      <div class="card-art">
        <img src="${song.cover}" alt="${song.title}" loading="lazy"/>
        <button class="card-play" aria-label="Play ${song.title}">▶</button>
      </div>
      <div class="card-title">${song.title}</div>
      <div class="card-sub">${song.artist}</div>
    </div>`;
}

function addCardListeners(container) {
  container.querySelectorAll('.music-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    card.addEventListener('click', e => {
      if (!e.target.closest('.card-play')) playSong(id);
    });
    card.querySelector('.card-play')?.addEventListener('click', e => {
      e.stopPropagation();
      playSong(id);
    });
  });
}

function renderArtists() {
  const row = $('artists-row');
  if (!row) return;
  row.innerHTML = ARTISTS.map(a => `
    <div class="music-card artist-card" data-artist="${a.name}">
      <div class="card-art">
        <img src="${a.img}" alt="${a.name}" loading="lazy"/>
        <button class="card-play" aria-label="Play ${a.name}">▶</button>
      </div>
      <div class="card-title">${a.name}</div>
      <div class="card-sub">${a.followers} followers</div>
    </div>
  `).join('');

  // Click artist -> play their first song
  row.querySelectorAll('.music-card').forEach(card => {
    card.addEventListener('click', () => {
      const artistName = card.dataset.artist;
      const song = SONGS.find(s => s.artist === artistName);
      if (song) playSong(song.id);
    });
  });
}

function renderFeaturedPlaylists() {
  const row = $('featured-playlists-row');
  if (!row) return;
  row.innerHTML = PLAYLISTS.map(pl => `
    <div class="music-card" data-playlist="${pl.id}">
      <div class="card-art">
        <img src="${pl.cover}" alt="${pl.name}" loading="lazy"/>
        <button class="card-play" aria-label="Play ${pl.name}">▶</button>
      </div>
      <div class="card-title">${pl.name}</div>
      <div class="card-sub">${pl.desc}</div>
    </div>
  `).join('');

  row.querySelectorAll('.music-card').forEach(card => {
    const id = parseInt(card.dataset.playlist);
    card.addEventListener('click', e => {
      if (e.target.closest('.card-play')) {
        const pl = PLAYLISTS.find(p => p.id === id);
        if (pl && pl.songs.length > 0) playSong(pl.songs[0]);
      } else {
        openPlaylist(id);
      }
    });
  });
}

function renderAllSongs() {
  const list = $('all-songs-list');
  if (!list) return;
  list.innerHTML = `
    <div class="song-list-header">
      <span>#</span>
      <span>TITLE</span>
      <span>ALBUM</span>
      <span>DURATION</span>
      <span></span>
    </div>
    ${SONGS.map((song, i) => songRowHTML(song, i + 1)).join('')}
  `;
  addSongRowListeners(list);
}

function songRowHTML(song, index) {
  const liked = state.likedSongs.includes(song.id);
  const isPlaying = state.currentSongId === song.id && state.isPlaying;
  return `
    <div class="song-row ${isPlaying ? 'playing' : ''}" data-id="${song.id}">
      <div class="song-num">
        <span class="num-text">${index}</span>
        <span class="play-inline">▶</span>
      </div>
      <div class="song-info">
        <img class="song-thumb" src="${song.cover}" alt="${song.title}" loading="lazy"/>
        <div class="song-info-text">
          <div class="song-title-text">${song.title}</div>
          <div class="song-artist-text">${song.artist}</div>
        </div>
      </div>
      <div class="song-album-text">${song.album}</div>
      <div class="song-duration">${song.duration}</div>
      <button class="song-like-btn ${liked ? 'liked' : ''}" data-id="${song.id}" aria-label="${liked ? 'Unlike' : 'Like'} ${song.title}">
        ${liked ? '♥' : '♡'}
      </button>
    </div>`;
}

function addSongRowListeners(container) {
  container.querySelectorAll('.song-row').forEach(row => {
    const id = parseInt(row.dataset.id);
    row.addEventListener('click', e => {
      if (!e.target.closest('.song-like-btn')) playSong(id);
    });
  });
  container.querySelectorAll('.song-like-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleLike(parseInt(btn.dataset.id));
    });
  });
}

/* ============================================================
   PLAYLIST VIEW
============================================================ */
function openPlaylist(playlistId) {
  const pl = PLAYLISTS.find(p => p.id === playlistId)
          || state.userPlaylists.find(p => p.id === playlistId);
  if (!pl) return;

  $('playlist-hero-img').src  = pl.cover || 'https://picsum.photos/seed/custom/300/300';
  $('playlist-hero-title').textContent = pl.name;
  $('playlist-hero-meta').textContent  = `${(pl.songs || []).length} songs`;

  const songList = $('playlist-songs-list');
  const songs = (pl.songs || []).map(id => getSong(id)).filter(Boolean);
  songList.innerHTML = `
    <div class="song-list-header">
      <span>#</span><span>TITLE</span><span>ALBUM</span><span>DURATION</span><span></span>
    </div>
    ${songs.map((song, i) => songRowHTML(song, i + 1)).join('')}
  `;
  addSongRowListeners(songList);

  // Big play button
  $('playlist-play-btn').onclick = () => {
    if (songs.length > 0) playSong(songs[0].id);
  };

  showSection('playlist');
}

/* ============================================================
   LIKED SONGS
============================================================ */
function renderLikedSongs() {
  const list  = $('liked-songs-list');
  const count = $('liked-count');
  const empty = $('liked-empty');
  if (!list) return;

  const songs = state.likedSongs.map(id => getSong(id)).filter(Boolean);
  count.textContent = `${songs.length} song${songs.length !== 1 ? 's' : ''}`;

  if (songs.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  list.innerHTML = `
    <div class="song-list-header">
      <span>#</span><span>TITLE</span><span>ALBUM</span><span>DURATION</span><span></span>
    </div>
    ${songs.map((song, i) => songRowHTML(song, i + 1)).join('')}
  `;
  addSongRowListeners(list);
}

function toggleLike(songId) {
  const song = getSong(songId);
  if (!song) return;
  const idx = state.likedSongs.indexOf(songId);
  if (idx === -1) {
    state.likedSongs.push(songId);
    toast(`Added to Liked Songs — ${song.title}`);
  } else {
    state.likedSongs.splice(idx, 1);
    toast(`Removed from Liked Songs`);
  }
  saveState();
  updateLikeButtons(songId);
  renderLikedSongs();
}

function updateLikeButtons(songId) {
  const liked = state.likedSongs.includes(songId);
  // Update all song-like-btns for this id
  document.querySelectorAll(`.song-like-btn[data-id="${songId}"]`).forEach(btn => {
    btn.classList.toggle('liked', liked);
    btn.textContent = liked ? '♥' : '♡';
  });
  // Update player heart
  if (state.currentSongId === songId) {
    playerLikeBtn.classList.toggle('liked', liked);
    playerLikeBtn.textContent = liked ? '♥' : '♡';
  }
}

/* ============================================================
   LIBRARY
============================================================ */
function renderLibrary() {
  const content = $('library-content');
  if (!content) return;
  const activeTab = document.querySelector('.lib-tab.active')?.dataset.tab || 'playlists';
  renderLibraryTab(activeTab);
}

function renderLibraryTab(tab) {
  const content = $('library-content');
  if (!content) return;

  if (tab === 'playlists') {
    const all = [...PLAYLISTS, ...state.userPlaylists];
    content.innerHTML = `
      <div class="cards-row">
        ${all.map(pl => `
          <div class="music-card" data-playlist="${pl.id}" style="cursor:pointer">
            <div class="card-art">
              <img src="${pl.cover || 'https://picsum.photos/seed/custom/300/300'}" alt="${pl.name}" loading="lazy"/>
              <button class="card-play">▶</button>
            </div>
            <div class="card-title">${pl.name}</div>
            <div class="card-sub">${(pl.songs || []).length} songs</div>
          </div>
        `).join('')}
      </div>`;
    content.querySelectorAll('.music-card').forEach(card => {
      const id = parseInt(card.dataset.playlist);
      card.addEventListener('click', e => {
        if (e.target.closest('.card-play')) {
          const pl = all.find(p => p.id === id);
          if (pl && pl.songs.length > 0) playSong(pl.songs[0]);
        } else {
          openPlaylist(id);
        }
      });
    });

  } else if (tab === 'artists') {
    content.innerHTML = `
      <div class="cards-row">
        ${ARTISTS.map(a => `
          <div class="music-card artist-card">
            <div class="card-art">
              <img src="${a.img}" alt="${a.name}" loading="lazy"/>
            </div>
            <div class="card-title">${a.name}</div>
            <div class="card-sub">${a.followers} followers</div>
          </div>
        `).join('')}
      </div>`;

  } else if (tab === 'albums') {
    // Dedupe albums
    const albums = [...new Map(SONGS.map(s => [s.album, s])).values()];
    content.innerHTML = `
      <div class="cards-row">
        ${albums.map(s => `
          <div class="music-card" data-id="${s.id}" style="cursor:pointer">
            <div class="card-art">
              <img src="${s.cover}" alt="${s.album}" loading="lazy"/>
              <button class="card-play">▶</button>
            </div>
            <div class="card-title">${s.album}</div>
            <div class="card-sub">${s.artist}</div>
          </div>
        `).join('')}
      </div>`;
    addCardListeners(content);
  }
}

/* ============================================================
   SEARCH
============================================================ */
function renderGenreGrid() {
  const grid = $('genre-grid');
  if (!grid) return;
  grid.innerHTML = GENRES.map(g => `
    <div class="genre-card" style="background:${g.color}" data-genre="${g.name}">
      ${g.name}
    </div>
  `).join('');
  grid.querySelectorAll('.genre-card').forEach(card => {
    card.addEventListener('click', () => {
      const genre = card.dataset.genre;
      $('search-input').value = genre;
      doSearch(genre);
    });
  });
}

function doSearch(query) {
  const resultList  = $('search-results-list');
  const genreGrid   = $('genre-grid');
  const resultLabel = $('search-result-label');
  const suggestions = $('search-suggestions');

  query = query.trim().toLowerCase();
  state.searchQuery = query;

  if (!query) {
    resultList.style.display  = 'none';
    genreGrid.style.display   = '';
    resultLabel.textContent   = 'Browse all';
    suggestions.classList.remove('visible');
    $('clear-search').classList.remove('visible');
    return;
  }

  $('clear-search').classList.add('visible');

  const results = SONGS.filter(s =>
    s.title.toLowerCase().includes(query) ||
    s.artist.toLowerCase().includes(query) ||
    s.album.toLowerCase().includes(query) ||
    s.genre.toLowerCase().includes(query)
  );

  // Suggestions dropdown
  if (results.length > 0 && query.length > 1) {
    suggestions.innerHTML = results.slice(0, 5).map(s => `
      <div class="suggestion-item" data-id="${s.id}">
        <img src="${s.cover}" alt="${s.title}" loading="lazy"/>
        <span>${s.title} <em style="color:var(--text-dim)">— ${s.artist}</em></span>
      </div>
    `).join('');
    suggestions.classList.add('visible');
    suggestions.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        playSong(parseInt(item.dataset.id));
        suggestions.classList.remove('visible');
      });
    });
  } else {
    suggestions.classList.remove('visible');
  }

  genreGrid.style.display  = 'none';
  resultList.style.display = 'block';
  resultLabel.textContent  = results.length > 0
    ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
    : `No results for "${query}"`;

  if (results.length === 0) {
    resultList.innerHTML = `<p class="empty-msg">Try a different search term.</p>`;
    return;
  }

  resultList.innerHTML = `
    <div class="song-list-header">
      <span>#</span><span>TITLE</span><span>ALBUM</span><span>DURATION</span><span></span>
    </div>
    ${results.map((song, i) => songRowHTML(song, i + 1)).join('')}
  `;
  addSongRowListeners(resultList);
}

/* ============================================================
   USER PLAYLISTS (Sidebar)
============================================================ */
function renderUserPlaylists() {
  const container = $('user-playlists-list');
  if (!container) return;
  const existing = container.querySelector('.playlist-label');
  container.innerHTML = '';
  if (existing) container.appendChild(existing.cloneNode(true));
  const label = document.createElement('p');
  label.className = 'playlist-label';
  label.textContent = 'YOUR PLAYLISTS';
  container.innerHTML = '';
  container.appendChild(label);

  state.userPlaylists.forEach(pl => {
    const btn = document.createElement('button');
    btn.className = 'user-playlist-item';
    btn.innerHTML = `<span class="user-playlist-dot"></span>${pl.name}`;
    btn.addEventListener('click', () => openPlaylist(pl.id));
    container.appendChild(btn);
  });
}

function createUserPlaylist(name) {
  if (!name.trim()) return;
  const pl = {
    id: Date.now(),
    name: name.trim(),
    cover: `https://picsum.photos/seed/${Date.now()}/300/300`,
    songs: [],
    desc: 'Your playlist',
  };
  state.userPlaylists.push(pl);
  saveState();
  renderUserPlaylists();
  toast(`Playlist "${pl.name}" created!`);
  showSection('library');
  renderLibrary();
}

/* ============================================================
   MUSIC PLAYER CORE
============================================================ */
function playSong(id) {
  const song = getSong(id);
  if (!song) return;

  state.currentSongId = id;
  audio.src = song.src;

  // Update player UI
  playerCover.src    = song.cover;
  playerTitle.textContent  = song.title;
  playerArtist.textContent = song.artist;
  totalTimeEl.textContent  = song.duration;

  // Like button state
  const liked = state.likedSongs.includes(id);
  playerLikeBtn.classList.toggle('liked', liked);
  playerLikeBtn.textContent = liked ? '♥' : '♡';

  // Play
  audio.volume = state.volume / 100;
  audio.play().then(() => {
    setPlayState(true);
  }).catch(() => {
    // Autoplay blocked — still show UI as "playing"
    setPlayState(true);
  });

  addRecentlyPlayed(id);
  saveState();

  // Highlight playing row
  document.querySelectorAll('.song-row').forEach(row => {
    row.classList.toggle('playing', parseInt(row.dataset.id) === id);
  });
}

function setPlayState(playing) {
  state.isPlaying = playing;
  if (playing) {
    playIcon.style.display  = 'none';
    pauseIcon.style.display = '';
    playerCover.classList.add('spinning');
    playerCover.classList.remove('paused');
    eqAnim.classList.add('active');
  } else {
    playIcon.style.display  = '';
    pauseIcon.style.display = 'none';
    playerCover.classList.add('paused');
    eqAnim.classList.remove('active');
  }
}

function togglePlayPause() {
  if (!state.currentSongId) {
    // Play first song if nothing loaded
    playSong(SONGS[0].id);
    return;
  }
  if (state.isPlaying) {
    audio.pause();
    setPlayState(false);
  } else {
    audio.play().catch(() => {});
    setPlayState(true);
  }
}

function skipNext() {
  const queue = state.isShuffle ? shuffledQueue() : state.queue;
  const idx   = queue.indexOf(state.currentSongId);
  const next  = queue[(idx + 1) % queue.length];
  playSong(next);
}

function skipPrev() {
  // If more than 3s in, restart
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  const queue = state.isShuffle ? shuffledQueue() : state.queue;
  const idx   = queue.indexOf(state.currentSongId);
  const prev  = queue[(idx - 1 + queue.length) % queue.length];
  playSong(prev);
}

function shuffledQueue() {
  return [...state.queue].sort(() => Math.random() - 0.5);
}

function updateRepeatBtn() {
  repeatBtn.classList.toggle('active', state.repeatMode > 0);
  repeatBtn.title = ['Repeat off', 'Repeat all', 'Repeat one'][state.repeatMode];
  if (state.repeatMode === 2) {
    repeatBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/></svg>`;
  } else {
    repeatBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>`;
  }
}

/* ============================================================
   AUDIO EVENTS
============================================================ */
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width  = `${pct}%`;
  progressThumb.style.left  = `${pct}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('ended', () => {
  if (state.repeatMode === 2) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } else {
    skipNext();
  }
});

audio.addEventListener('error', () => {
  // Song failed to load — skip to next
  console.warn('Audio error, skipping…');
  setTimeout(skipNext, 500);
});

/* ============================================================
   PROGRESS BAR — seek
============================================================ */
let seeking = false;

function seekTo(e) {
  const rect = progressWrap.querySelector('.progress-bar-bg').getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  if (audio.duration) {
    audio.currentTime = pct * audio.duration;
  }
  progressFill.style.width = `${pct * 100}%`;
  progressThumb.style.left = `${pct * 100}%`;
}

progressWrap.addEventListener('mousedown', e => { seeking = true; seekTo(e); });
document.addEventListener('mousemove', e => { if (seeking) seekTo(e); });
document.addEventListener('mouseup', () => { seeking = false; });
progressWrap.addEventListener('touchstart', e => {
  seeking = true;
  seekTo(e.touches[0]);
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (seeking) seekTo(e.touches[0]);
}, { passive: true });
document.addEventListener('touchend', () => { seeking = false; });

/* ============================================================
   VOLUME
============================================================ */
function setVolume(v) {
  state.volume = Math.max(0, Math.min(100, v));
  audio.volume = state.volume / 100;
  volumeSlider.value = state.volume;
  // Update track fill via CSS custom property
  volumeSlider.style.background = `linear-gradient(to right, var(--text) ${state.volume}%, var(--surface3) ${state.volume}%)`;
  const muted = state.volume === 0;
  volIcon.style.display   = muted ? 'none' : '';
  muteIconEl.style.display = muted ? '' : 'none';
  saveState();
}

volumeSlider.addEventListener('input', () => setVolume(parseInt(volumeSlider.value)));
muteBtn.addEventListener('click', () => {
  if (state.isMuted) {
    state.isMuted = false;
    setVolume(state.volume || 80);
  } else {
    state.isMuted = true;
    audio.volume = 0;
    volIcon.style.display   = 'none';
    muteIconEl.style.display = '';
  }
});

/* ============================================================
   PLAYER CONTROLS
============================================================ */
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', skipPrev);
nextBtn.addEventListener('click', skipNext);

shuffleBtn.addEventListener('click', () => {
  state.isShuffle = !state.isShuffle;
  shuffleBtn.classList.toggle('active', state.isShuffle);
  toast(state.isShuffle ? 'Shuffle on' : 'Shuffle off');
});

repeatBtn.addEventListener('click', () => {
  state.repeatMode = (state.repeatMode + 1) % 3;
  updateRepeatBtn();
  toast(['Repeat off', 'Repeat all', 'Repeat one'][state.repeatMode]);
});

playerLikeBtn.addEventListener('click', () => {
  if (state.currentSongId) toggleLike(state.currentSongId);
});

/* ============================================================
   KEYBOARD SHORTCUTS
============================================================ */
document.addEventListener('keydown', e => {
  // Don't intercept when typing in inputs
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      togglePlayPause();
      break;
    case 'ArrowRight':
      // Seek forward 5 seconds
      if (e.shiftKey) { skipNext(); }
      else { audio.currentTime = Math.min(audio.duration || 0, (audio.currentTime || 0) + 5); }
      break;
    case 'ArrowLeft':
      // Seek back 5 seconds
      if (e.shiftKey) { skipPrev(); }
      else { audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5); }
      break;
    case 'ArrowUp':
      e.preventDefault();
      setVolume(state.volume + 5);
      break;
    case 'ArrowDown':
      e.preventDefault();
      setVolume(state.volume - 5);
      break;
    case 'm': case 'M':
      muteBtn.click();
      break;
    case 's': case 'S':
      shuffleBtn.click();
      break;
    case 'r': case 'R':
      repeatBtn.click();
      break;
  }
});

/* ============================================================
   NAVIGATION EVENTS
============================================================ */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const section = btn.dataset.section;
    if (section) {
      showSection(section);
      if (section === 'library') renderLibrary();
      if (section === 'liked')   renderLikedSongs();
    }
  });
});

// Liked songs sidebar button
document.querySelector('.liked-songs-btn')?.addEventListener('click', () => {
  renderLikedSongs();
  showSection('liked');
});

// Create playlist button
$('create-playlist-btn')?.addEventListener('click', () => {
  $('playlist-modal').classList.add('open');
  $('playlist-name-input').focus();
});

$('modal-close')?.addEventListener('click', () => {
  $('playlist-modal').classList.remove('open');
});

$('playlist-modal')?.addEventListener('click', e => {
  if (e.target === $('playlist-modal')) $('playlist-modal').classList.remove('open');
});

$('modal-create-btn')?.addEventListener('click', () => {
  const name = $('playlist-name-input').value;
  if (name.trim()) {
    createUserPlaylist(name);
    $('playlist-name-input').value = '';
    $('playlist-modal').classList.remove('open');
  } else {
    $('playlist-name-input').focus();
  }
});

$('playlist-name-input')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') $('modal-create-btn').click();
});

// Library tabs
document.querySelectorAll('.lib-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.lib-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderLibraryTab(tab.dataset.tab);
  });
});

// Search input
const searchInput = $('search-input');
searchInput?.addEventListener('input', () => doSearch(searchInput.value));
searchInput?.addEventListener('focus', () => {
  if (state.searchQuery) {
    $('search-suggestions').classList.add('visible');
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search-bar-wrapper')) {
    $('search-suggestions')?.classList.remove('visible');
  }
});

$('clear-search')?.addEventListener('click', () => {
  searchInput.value = '';
  doSearch('');
  searchInput.focus();
});

// Mobile hamburger
hamburgerBtn?.addEventListener('click', () => {
  const isOpen = sidebar.classList.contains('open');
  if (isOpen) {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('visible');
    hamburgerBtn.classList.remove('open');
  } else {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('visible');
    hamburgerBtn.classList.add('open');
  }
});
sidebarOverlay?.addEventListener('click', closeMobileSidebar);

// Back/forward arrows (simple history simulation)
let sectionHistory = ['home'];
let histIdx = 0;

$('back-btn')?.addEventListener('click', () => {
  if (histIdx > 0) {
    histIdx--;
    showSection(sectionHistory[histIdx]);
  }
});
$('fwd-btn')?.addEventListener('click', () => {
  if (histIdx < sectionHistory.length - 1) {
    histIdx++;
    showSection(sectionHistory[histIdx]);
  }
});

// Track section changes for history
const origShowSection = showSection;

/* ============================================================
   INIT
============================================================ */
function init() {
  loadState();
  initLoadingScreen();

  // Set volume from saved state
  setVolume(state.volume);

  // Render home
  renderHome();
  renderGenreGrid();
  renderUserPlaylists();

  // If previously playing song, load its info (but don't autoplay)
  if (state.currentSongId) {
    const song = getSong(state.currentSongId);
    if (song) {
      playerCover.src           = song.cover;
      playerTitle.textContent   = song.title;
      playerArtist.textContent  = song.artist;
      totalTimeEl.textContent   = song.duration;
      const liked = state.likedSongs.includes(state.currentSongId);
      playerLikeBtn.classList.toggle('liked', liked);
      playerLikeBtn.textContent = liked ? '♥' : '♡';
    }
  }
}

// Run
init();
