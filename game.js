/**
 * DOUBLE AGENT - Enhanced Edition
 * Complete game with multilingual support, themes, audio, AI players, and new round-based gameplay
 */

// ============================================================================
// Translations (6 Languages)
// ============================================================================

const Translations = {
  en: {
    title: 'DOUBLE AGENT',
    byAuthor: 'By Aron Dervishi',
    tapToPlay: 'TAP TO PLAY',
    chooseOption: 'Choose an option:',
    createParty: 'Create Party',
    joinParty: 'Join Party',
    manual: 'Manual',
    offline: 'Offline',
    online: 'Online',
    settings: 'Settings',
    backToMenu: 'Back to Menu',
    save: 'Save',
    soundEffects: 'Sound Effects',
    backgroundMusic: 'Background Music',
    appearance: 'Appearance',
    language: 'Language',
    normal: 'Normal',
    dark: 'Dark',
    light: 'Light',
    settingsSaved: 'Settings saved!',
    partyName: 'Party Name',
    yourName: 'Your Name',
    privacy: 'Privacy',
    private: 'Private',
    public: 'Public',
    maxPlayers: 'Max Players',
    roundTime: 'Round Time (seconds)',
    createPartyBtn: 'Create Party',
    partyCode: 'Party Code',
    players: 'Players',
    startParty: 'Start Party',
    leaveParty: 'Leave Party',
    addClone: 'Add AI Clone',
    kick: 'Kick',
    waiting: 'Waiting for host...',
    needPlayers: 'Need 4+ players',
    joinCode: 'Party Code',
    join: 'Join',
    noLobbies: 'No public lobbies',
    round: 'Round',
    cardDrawPhase: 'Draw Phase',
    discussionPhase: 'Discussion Phase',
    votingPhase: 'Voting Phase',
    drawCard: 'Draw Card',
    skip: 'Skip',
    chat: 'Chat',
    send: 'Send',
    typeMessage: 'Type message...',
    areYouSure: 'Are you sure?',
    yes: 'Yes',
    no: 'No',
    agentWins: 'AGENT WINS!',
    civiliansWin: 'CIVILIANS WIN!',
    eliminated: 'Eliminated',
    agent: 'Agent',
    civilian: 'Civilian',
    vote: 'Vote',
    cardsLeft: 'Cards Left',
    protected: 'Protected',
    active: 'Active',
  },
  sq: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Nga Aron Dervishi',
    tapToPlay: 'PREK PËR TË LUAJTUR',
    chooseOption: 'Zgjidh një opsion:',
    createParty: 'Krijo Parti',
    joinParty: 'Bashkohu në Parti',
    manual: 'Manuali',
    offline: 'Jashtë linje',
    online: 'Në linjë',
    settings: 'Cilësimet',
    backToMenu: 'Kthehu në Menu',
    save: 'Ruaj',
    soundEffects: 'Efektet e zërit',
    backgroundMusic: 'Muzikë në sfond',
    appearance: 'Pamja',
    language: 'Gjuha',
    normal: 'Normale',
    dark: 'Errët',
    light: 'E çelët',
    settingsSaved: 'Cilësimet u ruajtën!',
    partyName: 'Emri i Partisë',
    yourName: 'Emri Yt',
    privacy: 'Privatësia',
    private: 'Private',
    public: 'Publike',
    maxPlayers: 'Lojtarë Maksimum',
    roundTime: 'Koha e Raundës (sekonda)',
    createPartyBtn: 'Krijo Parti',
    partyCode: 'Kodi i Partisë',
    players: 'Lojtarët',
    startParty: 'Fillo Partinë',
    leaveParty: 'Dil nga Partia',
    addClone: 'Shto AI Klon',
    kick: 'Përjashto',
    waiting: 'Duke pritur host-in...',
    needPlayers: 'Duhen 4+ lojtarë',
    joinCode: 'Kodi i Partisë',
    join: 'Bashkohu',
    noLobbies: 'Nuk ka parti publike',
    round: 'Raundi',
    cardDrawPhase: 'Faza e Tërheqjes',
    discussionPhase: 'Faza e Diskutimit',
    votingPhase: 'Faza e Votimit',
    drawCard: 'Tërheq Kartë',
    skip: 'Kalo',
    chat: 'Bisedë',
    send: 'Dërgo',
    typeMessage: 'Shkruaj mesazh...',
    areYouSure: 'Je i sigurt?',
    yes: 'Po',
    no: 'Jo',
    agentWins: 'AGJENTI FITON!',
    civiliansWin: 'CIVILËT FITOJNË!',
    eliminated: 'Eliminuar',
    agent: 'Agjent',
    civilian: 'Civil',
    vote: 'Voto',
    cardsLeft: 'Karta të Mbetura',
    protected: 'I Mbrojtur',
    active: 'Aktiv',
  },
  es: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Por Aron Dervishi',
    tapToPlay: 'TOCA PARA JUGAR',
    chooseOption: 'Elige una opción:',
    createParty: 'Crear Sala',
    joinParty: 'Unirse a Sala',
    manual: 'Manual',
    offline: 'Sin conexión',
    online: 'En línea',
    settings: 'Ajustes',
    backToMenu: 'Volver al Menú',
    save: 'Guardar',
    soundEffects: 'Efectos de sonido',
    backgroundMusic: 'Música de fondo',
    appearance: 'Apariencia',
    language: 'Idioma',
    normal: 'Normal',
    dark: 'Oscuro',
    light: 'Claro',
    settingsSaved: '¡Ajustes guardados!',
    partyName: 'Nombre de Sala',
    yourName: 'Tu Nombre',
    privacy: 'Privacidad',
    private: 'Privada',
    public: 'Pública',
    maxPlayers: 'Jugadores Máximos',
    roundTime: 'Tiempo de Ronda (segundos)',
    createPartyBtn: 'Crear Sala',
    partyCode: 'Código de Sala',
    players: 'Jugadores',
    startParty: 'Iniciar Sala',
    leaveParty: 'Salir de Sala',
    addClone: 'Añadir IA',
    kick: 'Expulsar',
    waiting: 'Esperando al anfitrión...',
    needPlayers: 'Se necesitan 4+ jugadores',
    joinCode: 'Código de Sala',
    join: 'Unirse',
    noLobbies: 'No hay salas públicas',
    round: 'Ronda',
    cardDrawPhase: 'Fase de Robo',
    discussionPhase: 'Fase de Discusión',
    votingPhase: 'Fase de Votación',
    drawCard: 'Robar Carta',
    skip: 'Saltar',
    chat: 'Chat',
    send: 'Enviar',
    typeMessage: 'Escribe mensaje...',
    areYouSure: '¿Estás seguro?',
    yes: 'Sí',
    no: 'No',
    agentWins: '¡EL AGENTE GANA!',
    civiliansWin: '¡LOS CIVILES GANAN!',
    eliminated: 'Eliminado',
    agent: 'Agente',
    civilian: 'Civil',
    vote: 'Votar',
    cardsLeft: 'Cartas Restantes',
    protected: 'Protegido',
    active: 'Activo',
  },
  fr: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Par Aron Dervishi',
    tapToPlay: 'APPUYEZ POUR JOUER',
    chooseOption: 'Choisissez:',
    createParty: 'Créer Partie',
    joinParty: 'Rejoindre',
    manual: 'Manuel',
    offline: 'Hors ligne',
    online: 'En ligne',
    settings: 'Paramètres',
    backToMenu: 'Retour',
    save: 'Enregistrer',
    soundEffects: 'Effets sonores',
    backgroundMusic: 'Musique',
    appearance: 'Apparence',
    language: 'Langue',
    normal: 'Normal',
    dark: 'Sombre',
    light: 'Clair',
    settingsSaved: 'Paramètres enregistrés!',
    partyName: 'Nom',
    yourName: 'Votre Nom',
    privacy: 'Confidentialité',
    private: 'Privée',
    public: 'Publique',
    maxPlayers: 'Joueurs Max',
    roundTime: 'Temps (secondes)',
    createPartyBtn: 'Créer',
    partyCode: 'Code',
    players: 'Joueurs',
    startParty: 'Démarrer',
    leaveParty: 'Quitter',
    addClone: 'Ajouter IA',
    kick: 'Exclure',
    waiting: 'En attente...',
    needPlayers: '4+ joueurs requis',
    joinCode: 'Code',
    join: 'Rejoindre',
    noLobbies: 'Aucune partie',
    round: 'Tour',
    cardDrawPhase: 'Phase Pioche',
    discussionPhase: 'Discussion',
    votingPhase: 'Vote',
    drawCard: 'Piocher',
    skip: 'Passer',
    chat: 'Chat',
    send: 'Envoyer',
    typeMessage: 'Message...',
    areYouSure: 'Êtes-vous sûr?',
    yes: 'Oui',
    no: 'Non',
    agentWins: 'AGENT GAGNE!',
    civiliansWin: 'CIVILS GAGNENT!',
    eliminated: 'Éliminé',
    agent: 'Agent',
    civilian: 'Civil',
    vote: 'Voter',
    cardsLeft: 'Cartes',
    protected: 'Protégé',
    active: 'Actif',
  },
  de: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Von Aron Dervishi',
    tapToPlay: 'TIPPEN ZUM SPIELEN',
    chooseOption: 'Wähle:',
    createParty: 'Party Erstellen',
    joinParty: 'Beitreten',
    manual: 'Anleitung',
    offline: 'Offline',
    online: 'Online',
    settings: 'Einstellungen',
    backToMenu: 'Zurück',
    save: 'Speichern',
    soundEffects: 'Soundeffekte',
    backgroundMusic: 'Musik',
    appearance: 'Aussehen',
    language: 'Sprache',
    normal: 'Normal',
    dark: 'Dunkel',
    light: 'Hell',
    settingsSaved: 'Gespeichert!',
    partyName: 'Name',
    yourName: 'Dein Name',
    privacy: 'Privatsphäre',
    private: 'Privat',
    public: 'Öffentlich',
    maxPlayers: 'Max Spieler',
    roundTime: 'Zeit (Sekunden)',
    createPartyBtn: 'Erstellen',
    partyCode: 'Code',
    players: 'Spieler',
    startParty: 'Starten',
    leaveParty: 'Verlassen',
    addClone: 'KI Hinzufügen',
    kick: 'Kicken',
    waiting: 'Warte...',
    needPlayers: '4+ Spieler',
    joinCode: 'Code',
    join: 'Beitreten',
    noLobbies: 'Keine Partys',
    round: 'Runde',
    cardDrawPhase: 'Ziehphase',
    discussionPhase: 'Diskussion',
    votingPhase: 'Abstimmung',
    drawCard: 'Ziehen',
    skip: 'Überspringen',
    chat: 'Chat',
    send: 'Senden',
    typeMessage: 'Nachricht...',
    areYouSure: 'Bist du sicher?',
    yes: 'Ja',
    no: 'Nein',
    agentWins: 'AGENT GEWINNT!',
    civiliansWin: 'ZIVILISTEN GEWINNEN!',
    eliminated: 'Eliminiert',
    agent: 'Agent',
    civilian: 'Zivilist',
    vote: 'Abstimmen',
    cardsLeft: 'Karten',
    protected: 'Geschützt',
    active: 'Aktiv',
  },
  it: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Di Aron Dervishi',
    tapToPlay: 'TOCCA PER GIOCARE',
    chooseOption: 'Scegli:',
    createParty: 'Crea Partita',
    joinParty: 'Unisciti',
    manual: 'Manuale',
    offline: 'Offline',
    online: 'Online',
    settings: 'Impostazioni',
    backToMenu: 'Torna',
    save: 'Salva',
    soundEffects: 'Effetti sonori',
    backgroundMusic: 'Musica',
    appearance: 'Aspetto',
    language: 'Lingua',
    normal: 'Normale',
    dark: 'Scuro',
    light: 'Chiaro',
    settingsSaved: 'Salvato!',
    partyName: 'Nome',
    yourName: 'Tuo Nome',
    privacy: 'Privacy',
    private: 'Privata',
    public: 'Pubblica',
    maxPlayers: 'Giocatori Max',
    roundTime: 'Tempo (secondi)',
    createPartyBtn: 'Crea',
    partyCode: 'Codice',
    players: 'Giocatori',
    startParty: 'Inizia',
    leaveParty: 'Lascia',
    addClone: 'Aggiungi IA',
    kick: 'Espelli',
    waiting: 'In attesa...',
    needPlayers: '4+ giocatori',
    joinCode: 'Codice',
    join: 'Unisciti',
    noLobbies: 'Nessuna partita',
    round: 'Turno',
    cardDrawPhase: 'Fase Pesca',
    discussionPhase: 'Discussione',
    votingPhase: 'Votazione',
    drawCard: 'Pesca',
    skip: 'Salta',
    chat: 'Chat',
    send: 'Invia',
    typeMessage: 'Messaggio...',
    areYouSure: 'Sei sicuro?',
    yes: 'Sì',
    no: 'No',
    agentWins: 'AGENTE VINCE!',
    civiliansWin: 'CIVILI VINCONO!',
    eliminated: 'Eliminato',
    agent: 'Agente',
    civilian: 'Civile',
    vote: 'Vota',
    cardsLeft: 'Carte',
    protected: 'Protetto',
    active: 'Attivo',
  },
};

function t(key) {
  const lang = GameState.settings.language || 'en';
  return Translations[lang]?.[key] || Translations.en[key] || key;
}

// ============================================================================
// AI Names
// ============================================================================

const AI_NAMES = [
  'Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery',
  'Quinn', 'Blake', 'Drew', 'Sage', 'Rowan', 'Kai', 'Phoenix', 'River'
];

function generateAIName() {
  const usedNames = GameState.party.players.map(p => p.name);
  const availableNames = AI_NAMES.filter(name => !usedNames.includes(`AI ${name}`));
  if (availableNames.length === 0) return `AI ${Math.floor(Math.random() * 1000)}`;
  return `AI ${availableNames[Math.floor(Math.random() * availableNames.length)]}`;
}

// ============================================================================
// Game State
// ============================================================================

const GameState = {
  screen: 'splash',
  players: [],
  currentRound: 1,
  totalRounds: 5,
  deck: [],
  roundPhase: 'draw',
  phaseTimer: 10,
  timerInterval: null,
  chat: [],
  votes: {},
  drawDecisions: {},
  
  party: {
    code: null,
    name: null,
    isHost: false,
    isPrivate: true,
    maxPlayers: 8,
    roundTime: 120,
    players: [],
  },
  
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    theme: 'normal',
    language: 'en',
  },
};

// ============================================================================
// Card Definitions
// ============================================================================

const CardTypes = [
  { title: 'Investigate', desc: 'Look at target player\'s role' },
  { title: 'Eliminate', desc: 'Remove target player from game' },
  { title: 'Swap Roles', desc: 'Exchange roles with target' },
  { title: 'Protect', desc: 'Target cannot be eliminated' },
  { title: 'Reveal', desc: 'Show target\'s role to all' },
  { title: 'Block', desc: 'Cancel last card played' },
  { title: 'Confuse', desc: 'Shuffle all roles' },
  { title: 'Skip Turn', desc: 'Target loses next turn' },
  { title: 'Draw Two', desc: 'Target draws 2 cards' },
  { title: 'Pass', desc: 'No effect' },
];

// ============================================================================
// Initialize & Load Settings
// ============================================================================

function loadSettings() {
  try {
    const saved = localStorage.getItem('doubleAgentSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      GameState.settings = { ...GameState.settings, ...settings };
      applyTheme(GameState.settings.theme);
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
}

function saveSettings() {
  try {
    localStorage.setItem('doubleAgentSettings', JSON.stringify(GameState.settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

function applyTheme(theme) {
  document.body.className = `theme-${theme}`;
  GameState.settings.theme = theme;
}

// ============================================================================
// Splash Screen
// ============================================================================

function renderSplash() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="splash-screen" onclick="goToHome()">
      <div class="splash-content">
        <div class="splash-title">${t('title')}</div>
        <div class="splash-subtitle">${t('byAuthor')}</div>
        <div class="splash-tap">${t('tapToPlay')}</div>
      </div>
    </div>
  `;
}

function goToHome() {
  GameState.screen = 'home';
  renderHome();
}

// ============================================================================
// Home Screen
// ============================================================================

function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="home-screen">
      <div class="home-title">${t('title')}</div>
      <div class="home-panel">
        <div class="home-hint">${t('chooseOption')}</div>
        
        <div class="button-row">
          <button class="home-btn primary" onclick="showCreateParty()">${t('createParty')}</button>
          <button class="home-btn" onclick="showJoinParty()">${t('joinParty')}</button>
        </div>
        
        <div class="button-row">
          <button class="home-btn" onclick="goToManual()">${t('manual')}</button>
          <button class="home-btn" onclick="goToOffline()">${t('offline')}</button>
        </div>
        
        <div class="button-row">
          <button class="home-btn" onclick="showOnlineMessage()">${t('online')}</button>
          <button class="home-btn" onclick="showSettings()">${t('settings')}</button>
        </div>
      </div>
    </div>
  `;
}

function showCreateParty() {
  GameState.screen = 'create_party';
  renderCreateParty();
}

function showJoinParty() {
  GameState.screen = 'join_party';
  renderJoinParty();
}

function goToManual() {
  GameState.screen = 'manual';
  renderManual();
}

function goToOffline() {
  GameState.screen = 'setup';
  renderSetup();
}

function showOnlineMessage() {
  GameState.screen = 'online_lobbies';
  renderOnlineLobbies();
}

function showSettings() {
  GameState.screen = 'settings';
  renderSettings();
}

// ============================================================================
// Manual Screen
// ============================================================================

function renderManual() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="manual-screen">
      <div class="panel">
        <div class="panel-title">${t('manual')}</div>
        
        <div style="max-height: 60vh; overflow-y: auto; padding: 10px;">
          <h3>Game Overview</h3>
          <p>Double Agent is a social deduction game where players must identify the hidden Agent before it's too late.</p>
          
          <h3>Setup</h3>
          <p><strong>Players:</strong> 4-8 players</p>
          <p><strong>Roles:</strong> One Agent, rest are Civilians</p>
          <p><strong>Deck:</strong> Only 10 cards total</p>
          <p><strong>Rounds:</strong> 5 rounds (4 players) or 6 rounds (5+ players)</p>
          
          <h3>Round Structure</h3>
          <p><strong>Draw Phase (10 seconds):</strong> All players simultaneously choose to draw a card or skip. No one can see if you drew or skipped.</p>
          <p><strong>Discussion Phase (2 minutes):</strong> Players chat, play cards, and discuss who might be the Agent.</p>
          <p><strong>Voting Phase (30 seconds):</strong> Everyone votes to eliminate one player.</p>
          
          <h3>Important Rules</h3>
          <p>• Cards are private - no one sees your hand or if you drew</p>
          <p>• Only 10 cards in the deck for the entire game</p>
          <p>• Final round with 4 players: only 2 can draw</p>
          <p>• All drawing happens simultaneously (no turns)</p>
          <p>• After each round, vote to eliminate someone</p>
          
          <h3>Win Conditions</h3>
          <p><strong>Civilians Win:</strong> Eliminate the Agent</p>
          <p><strong>Agent Wins:</strong> Eliminate all Civilians</p>
          
          <h3>Card Effects</h3>
          <p><strong>Investigate:</strong> See target's role</p>
          <p><strong>Eliminate:</strong> Remove target from game</p>
          <p><strong>Protect:</strong> Target can't be eliminated</p>
          <p><strong>Reveal:</strong> Show target's role to all</p>
          <p><strong>Swap Roles:</strong> Exchange roles with target</p>
        </div>
        
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

// ============================================================================
// Settings Screen
// ============================================================================

function renderSettings() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="settings-screen">
      <div class="panel">
        <div class="panel-title">${t('settings')}</div>
        
        <div class="settings-section">
          <h3>Audio</h3>
          <label class="setting-item">
            <input type="checkbox" id="soundEnabled" ${GameState.settings.soundEnabled ? 'checked' : ''} />
            <span>${t('soundEffects')}</span>
          </label>
          <label class="setting-item">
            <input type="checkbox" id="musicEnabled" ${GameState.settings.musicEnabled ? 'checked' : ''} />
            <span>${t('backgroundMusic')}</span>
          </label>
        </div>
        
        <div class="settings-section">
          <h3>${t('appearance')}</h3>
          <div class="theme-buttons">
            <button class="theme-btn ${GameState.settings.theme === 'normal' ? 'active' : ''}" onclick="changeTheme('normal')">${t('normal')}</button>
            <button class="theme-btn ${GameState.settings.theme === 'dark' ? 'active' : ''}" onclick="changeTheme('dark')">${t('dark')}</button>
            <button class="theme-btn ${GameState.settings.theme === 'light' ? 'active' : ''}" onclick="changeTheme('light')">${t('light')}</button>
          </div>
        </div>
        
        <div class="settings-section">
          <h3>${t('language')}</h3>
          <select id="languageSelect" class="input">
            <option value="en" ${GameState.settings.language === 'en' ? 'selected' : ''}>English</option>
            <option value="sq" ${GameState.settings.language === 'sq' ? 'selected' : ''}>Shqip</option>
            <option value="es" ${GameState.settings.language === 'es' ? 'selected' : ''}>Español</option>
            <option value="fr" ${GameState.settings.language === 'fr' ? 'selected' : ''}>Français</option>
            <option value="de" ${GameState.settings.language === 'de' ? 'selected' : ''}>Deutsch</option>
            <option value="it" ${GameState.settings.language === 'it' ? 'selected' : ''}>Italiano</option>
          </select>
        </div>
        
        <button class="btn primary" onclick="saveSettingsAndApply()">${t('save')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="settingsNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
}

function changeTheme(theme) {
  applyTheme(theme);
  renderSettings();
}

function saveSettingsAndApply() {
  GameState.settings.soundEnabled = document.getElementById('soundEnabled').checked;
  GameState.settings.musicEnabled = document.getElementById('musicEnabled').checked;
  GameState.settings.language = document.getElementById('languageSelect').value;
  
  saveSettings();
  
  document.getElementById('settingsNotice').textContent = t('settingsSaved');
  setTimeout(() => {
    renderSettings();
  }, 1000);
}

// ============================================================================
// Create Party Screen
// ============================================================================

function renderCreateParty() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="party-screen">
      <div class="panel">
        <div class="panel-title">${t('createParty')}</div>
        
        <div class="label">${t('partyName')}</div>
        <input type="text" id="partyName" class="input" placeholder="${t('partyName')}" maxlength="30" />
        
        <div class="label">${t('yourName')}</div>
        <input type="text" id="hostName" class="input" placeholder="${t('yourName')}" maxlength="18" />
        
        <div class="label">${t('maxPlayers')}</div>
        <input type="number" id="maxPlayers" class="input" min="4" max="8" value="8" />
        
        <div class="label">${t('roundTime')}</div>
        <input type="number" id="roundTime" class="input" min="30" max="300" value="120" />
        
        <div class="label">${t('privacy')}</div>
        <div class="theme-buttons">
          <button class="theme-btn active" id="privateBtn" onclick="setPrivacy(true)">${t('private')}</button>
          <button class="theme-btn" id="publicBtn" onclick="setPrivacy(false)">${t('public')}</button>
        </div>
        
        <button class="btn primary" onclick="createParty()">${t('createPartyBtn')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="partyNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
  
  GameState.party.isPrivate = true;
}

function setPrivacy(isPrivate) {
  GameState.party.isPrivate = isPrivate;
  document.getElementById('privateBtn').classList.toggle('active', isPrivate);
  document.getElementById('publicBtn').classList.toggle('active', !isPrivate);
}

function createParty() {
  const partyName = document.getElementById('partyName').value.trim();
  const hostName = document.getElementById('hostName').value.trim();
  const maxPlayers = parseInt(document.getElementById('maxPlayers').value);
  const roundTime = parseInt(document.getElementById('roundTime').value);
  
  if (!partyName) {
    document.getElementById('partyNotice').textContent = 'Please enter a party name';
    return;
  }
  
  if (!hostName) {
    document.getElementById('partyNotice').textContent = 'Please enter your name';
    return;
  }
  
  const code = generatePartyCode();
  
  GameState.party.code = code;
  GameState.party.name = partyName;
  GameState.party.isHost = true;
  GameState.party.maxPlayers = maxPlayers;
  GameState.party.roundTime = roundTime;
  GameState.party.players = [{
    id: 1,
    name: hostName,
    isHost: true,
    isAI: false,
  }];
  
  GameState.screen = 'party_lobby';
  renderPartyLobby();
}

function generatePartyCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// ============================================================================
// Join Party Screen
// ============================================================================

function renderJoinParty() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="party-screen">
      <div class="panel">
        <div class="panel-title">${t('joinParty')}</div>
        
        <div class="label">${t('joinCode')}</div>
        <input type="text" id="joinCode" class="input" placeholder="${t('joinCode')}" maxlength="6" style="text-transform: uppercase;" />
        
        <div class="label">${t('yourName')}</div>
        <input type="text" id="joinName" class="input" placeholder="${t('yourName')}" maxlength="18" />
        
        <button class="btn primary" onclick="joinParty()">${t('join')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="joinNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
}

function joinParty() {
  const code = document.getElementById('joinCode').value.trim().toUpperCase();
  const name = document.getElementById('joinName').value.trim();
  
  if (!code || code.length !== 6) {
    document.getElementById('joinNotice').textContent = 'Please enter a valid 6-digit code';
    return;
  }
  
  if (!name) {
    document.getElementById('joinNotice').textContent = 'Please enter your name';
    return;
  }
  
  document.getElementById('joinNotice').textContent = 'Party not found';
}

// ============================================================================
// Online Lobbies Screen
// ============================================================================

function renderOnlineLobbies() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="online-screen">
      <div class="panel">
        <div class="panel-title">${t('online')}</div>
        
        <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
          <div style="font-size: 48px; margin-bottom: 20px;">🌐</div>
          <div style="font-size: 18px; margin-bottom: 10px;">${t('noLobbies')}</div>
          <div style="font-size: 14px;">Be the first to create a public party!</div>
        </div>
        
        <button class="btn primary" onclick="showCreateParty()">${t('createParty')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

// ============================================================================
// Party Lobby Screen
// ============================================================================

function renderPartyLobby() {
  const app = document.getElementById('app');
  const canStart = GameState.party.players.length >= 4;
  const isFull = GameState.party.players.length >= GameState.party.maxPlayers;
  
  app.innerHTML = `
    <div class="lobby-screen">
      <div class="panel">
        <div class="panel-title">${GameState.party.name}</div>
        
        <div style="text-align: center; margin: 20px 0;">
          <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 8px;">${t('partyCode')}</div>
          <div style="font-size: 32px; font-weight: 1000; letter-spacing: 0.2em; color: var(--accent-color);">${GameState.party.code}</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 8px;">${GameState.party.isPrivate ? '🔒 ' + t('private') : '🔓 ' + t('public')}</div>
        </div>
        
        <div style="margin: 20px 0;">
          <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 10px;">${t('players')} (${GameState.party.players.length}/${GameState.party.maxPlayers})</div>
          <div style="max-height: 200px; overflow-y: auto;">
            ${GameState.party.players.map(p => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; margin: 5px 0; background: var(--surface-bg); border-radius: 8px; border: 1px solid var(--border-color);">
                <span>${p.name}${p.isHost ? ' (Host)' : ''}${p.isAI ? ' 🤖' : ''}</span>
                ${GameState.party.isHost && !p.isHost ? `<button class="btn danger" style="padding: 6px 12px; margin: 0;" onclick="kickPlayer(${p.id})">${t('kick')}</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        
        ${GameState.party.isHost ? `
          <button class="btn ${isFull ? '' : 'primary'}" onclick="addAIClone()" ${isFull ? 'disabled' : ''}>${t('addClone')}</button>
          <button class="btn primary ${!canStart ? '' : ''}" onclick="startPartyGame()" ${!canStart ? 'disabled' : ''}>${t('startParty')} ${!canStart ? '(' + t('needPlayers') + ')' : ''}</button>
        ` : `
          <div style="text-align: center; padding: 20px; color: var(--text-secondary);">${t('waiting')}</div>
        `}
        
        <button class="btn danger" onclick="confirmLeaveParty()">${t('leaveParty')}</button>
      </div>
    </div>
  `;
}

function addAIClone() {
  if (GameState.party.players.length >= GameState.party.maxPlayers) {
    return;
  }
  
  const aiName = generateAIName();
  const newId = Math.max(...GameState.party.players.map(p => p.id)) + 1;
  
  GameState.party.players.push({
    id: newId,
    name: aiName,
    isHost: false,
    isAI: true,
  });
  
  renderPartyLobby();
}

function kickPlayer(playerId) {
  GameState.party.players = GameState.party.players.filter(p => p.id !== playerId);
  renderPartyLobby();
}

function confirmLeaveParty() {
  showModal(t('areYouSure'), [
    { text: t('yes'), action: () => { leaveParty(); hideModal(); } },
    { text: t('no'), action: hideModal }
  ]);
}

function leaveParty() {
  GameState.party = {
    code: null,
    name: null,
    isHost: false,
    isPrivate: true,
    maxPlayers: 8,
    roundTime: 120,
    players: [],
  };
  backToHome();
}

function startPartyGame() {
  if (GameState.party.players.length < 4) {
    return;
  }
  
  GameState.players = GameState.party.players.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: 'civilian',
    hand: [],
    eliminated: false,
    protected: false,
    isAI: p.isAI || false,
    hasDrawn: false,
    hasVoted: false,
  }));
  
  assignRoles();
  GameState.deck = createDeck();
  GameState.totalRounds = GameState.players.length === 4 ? 5 : 6;
  GameState.currentRound = 1;
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.votes = {};
  
  GameState.screen = 'game';
  startTimer();
  renderGame();
  
  if (GameState.players.some(p => p.isAI)) {
    setTimeout(simulateAIActions, 2000);
  }
}

function assignRoles() {
  const roles = ['agent', ...Array(GameState.players.length - 1).fill('civilian')];
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }
  GameState.players.forEach((p, i) => p.role = roles[i]);
}

function createDeck() {
  const deck = [];
  for (let i = 0; i < 10; i++) {
    const card = CardTypes[Math.floor(Math.random() * CardTypes.length)];
    deck.push({ ...card, id: Math.random() });
  }
  return deck;
}

// ============================================================================
// Offline Setup Screen
// ============================================================================

function renderSetup() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="setup-screen">
      <div class="panel">
        <div class="panel-title">${t('offline')}</div>
        
        <div class="label">${t('maxPlayers')} (4-8)</div>
        <input type="number" id="playerCount" class="input" min="4" max="8" value="4" />
        
        <button class="btn" onclick="generatePlayerInputs()">Generate Name Fields</button>
        <button class="btn" onclick="generateRandomNames()">Generate Random Names</button>
        
        <div id="playerInputs" style="margin-top: 20px;"></div>
        
        <button class="btn primary" id="startOfflineBtn" style="display: none;" onclick="startOfflineGame()">${t('startParty')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

function generatePlayerInputs() {
  const count = parseInt(document.getElementById('playerCount').value);
  if (count < 4 || count > 8) {
    alert('Please enter a number between 4 and 8');
    return;
  }

  const container = document.getElementById('playerInputs');
  container.innerHTML = '';
  
  for (let i = 0; i < count; i++) {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'display: flex; gap: 10px; margin-bottom: 10px;';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input';
    input.placeholder = `Player ${i + 1} Name`;
    input.id = `player${i}`;
    input.style.flex = '1';
    
    const aiBtn = document.createElement('button');
    aiBtn.className = 'btn';
    aiBtn.textContent = 'AI';
    aiBtn.style.cssText = 'padding: 10px 20px; margin: 0;';
    aiBtn.onclick = () => {
      input.value = generateAIName();
    };
    
    wrapper.appendChild(input);
    wrapper.appendChild(aiBtn);
    container.appendChild(wrapper);
  }

  document.getElementById('startOfflineBtn').style.display = 'block';
}

function generateRandomNames() {
  const count = parseInt(document.getElementById('playerCount').value);
  if (count < 4 || count > 8) {
    alert('Please enter a number between 4 and 8');
    return;
  }
  
  generatePlayerInputs();
  
  const usedNames = [];
  for (let i = 0; i < count; i++) {
    let name;
    do {
      name = AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
    } while (usedNames.includes(name));
    usedNames.push(name);
    document.getElementById(`player${i}`).value = name;
  }
}

function startOfflineGame() {
  const count = parseInt(document.getElementById('playerCount').value);
  const players = [];
  
  for (let i = 0; i < count; i++) {
    const name = document.getElementById(`player${i}`).value.trim();
    if (!name) {
      alert(`Please enter a name for Player ${i + 1}`);
      return;
    }
    players.push({
      id: i + 1,
      name: name,
      role: 'civilian',
      hand: [],
      eliminated: false,
      protected: false,
      isAI: name.startsWith('AI '),
      hasDrawn: false,
      hasVoted: false,
    });
  }

  assignRoles();
  GameState.players = players;
  GameState.deck = createDeck();
  GameState.totalRounds = players.length === 4 ? 5 : 6;
  GameState.currentRound = 1;
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.votes = {};
  GameState.party.roundTime = 120;
  
  GameState.screen = 'game';
  startTimer();
  renderGame();
  
  if (GameState.players.some(p => p.isAI)) {
    setTimeout(simulateAIActions, 2000);
  }
}

// ============================================================================
// Game Screen
// ============================================================================

function renderGame() {
  const app = document.getElementById('app');
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  
  let phaseText = '';
  if (GameState.roundPhase === 'draw') {
    phaseText = t('cardDrawPhase');
  } else if (GameState.roundPhase === 'discussion') {
    phaseText = t('discussionPhase');
  } else if (GameState.roundPhase === 'voting') {
    phaseText = t('votingPhase');
  }
  
  const timerClass = GameState.phaseTimer <= 10 ? 'danger' : GameState.phaseTimer <= 30 ? 'warning' : '';
  
  app.innerHTML = `
    <div class="game-screen">
      <div style="position: fixed; top: 20px; left: 20px; z-index: 100;">
        <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 5px;">${t('round')} ${GameState.currentRound}/${GameState.totalRounds}</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 5px;">${phaseText}</div>
        <div class="timer-display ${timerClass}" id="timer">${GameState.phaseTimer}s</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin-top: 5px;">${t('cardsLeft')}: ${GameState.deck.length}</div>
      </div>
      
      <div style="position: fixed; top: 20px; right: 20px; z-index: 100;">
        <button class="btn danger" style="padding: 10px 20px;" onclick="confirmLeaveGame()">${t('leaveParty')}</button>
      </div>
      
      <div style="display: flex; height: 100vh; padding: 120px 20px 20px 20px;">
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
          ${renderPlayerGrid()}
        </div>
        
        <div style="width: 300px; display: flex; flex-direction: column; gap: 20px;">
          ${renderChatBox()}
          ${renderCardArea()}
        </div>
      </div>
    </div>
  `;
  
  setTimeout(() => {
    const chatBox = document.getElementById('chatMessages');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }, 0);
  
  setupDragAndDrop();
}

function renderPlayerGrid() {
  const playerCount = GameState.players.length;
  const cols = playerCount <= 4 ? 2 : playerCount <= 6 ? 3 : 4;
  
  return `
    <div style="display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 15px; max-width: 800px;">
      ${GameState.players.map(p => renderPlayerSquare(p)).join('')}
    </div>
  `;
}

function renderPlayerSquare(player) {
  const classes = ['player-square'];
  if (player.eliminated) classes.push('eliminated');
  
  let statusText = t('active');
  if (player.eliminated) {
    statusText = `${t('eliminated')} (${player.role === 'agent' ? t('agent') : t('civilian')})`;
  } else if (player.protected) {
    statusText = t('protected');
  }
  
  return `
    <div class="${classes.join(' ')}" data-player-id="${player.id}" style="padding: 20px; text-align: center; background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; min-width: 150px;">
      <div style="font-size: 16px; font-weight: 800; margin-bottom: 8px;">${player.name}${player.isAI ? ' 🤖' : ''}</div>
      <div style="font-size: 12px; color: var(--text-secondary);">${statusText}</div>
      ${GameState.roundPhase === 'voting' && !player.eliminated ? `
        <button class="btn primary" style="margin-top: 10px; padding: 8px 16px;" onclick="castVote(${player.id})">${t('vote')}</button>
      ` : ''}
    </div>
  `;
}

function renderChatBox() {
  return `
    <div style="flex: 1; display: flex; flex-direction: column; background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px; min-height: 300px;">
      <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('chat')}</div>
      <div id="chatMessages" style="flex: 1; overflow-y: auto; margin-bottom: 10px;">
        ${GameState.chat.map(msg => `
          <div style="margin-bottom: 8px;">
            <div style="font-size: 11px; font-weight: 800; color: var(--accent-color);">${msg.sender}</div>
            <div style="font-size: 13px; color: var(--text-primary);">${msg.text}</div>
          </div>
        `).join('')}
      </div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="chatInput" class="input" placeholder="${t('typeMessage')}" maxlength="180" style="flex: 1; margin: 0;" onkeydown="if(event.key==='Enter')sendChat()" />
        <button class="btn primary" style="padding: 10px 20px; margin: 0;" onclick="sendChat()">${t('send')}</button>
      </div>
    </div>
  `;
}

function renderCardArea() {
  const myPlayer = GameState.players[0];
  
  if (GameState.roundPhase === 'draw') {
    const canDraw = !myPlayer.hasDrawn && !myPlayer.eliminated;
    const isFinalRound = GameState.currentRound === GameState.totalRounds && GameState.players.length === 4;
    const drawCount = Object.values(GameState.drawDecisions).filter(d => d === 'draw').length;
    const finalRoundLimit = isFinalRound && drawCount >= 2;
    
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('cardDrawPhase')}</div>
        <div style="display: flex; gap: 10px;">
          <button class="btn primary" style="flex: 1;" onclick="makeDrawDecision('draw')" ${!canDraw || finalRoundLimit || GameState.deck.length === 0 ? 'disabled' : ''}>${t('drawCard')}</button>
          <button class="btn" style="flex: 1;" onclick="makeDrawDecision('skip')" ${!canDraw ? 'disabled' : ''}>${t('skip')}</button>
        </div>
        ${isFinalRound ? `<div style="font-size: 11px; color: var(--text-secondary); margin-top: 8px; text-align: center;">Final round: Only 2 can draw</div>` : ''}
      </div>
    `;
  } else if (GameState.roundPhase === 'discussion') {
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">Your Hand</div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${myPlayer.hand.map((card, idx) => `
            <div class="card-item" draggable="true" data-card-index="${idx}" style="padding: 12px; background: var(--button-bg); border: 2px solid var(--border-color); border-radius: 8px; cursor: grab;">
              <div style="font-size: 13px; font-weight: 800; color: var(--accent-color);">${card.title}</div>
              <div style="font-size: 11px; color: var(--text-secondary);">${card.desc}</div>
            </div>
          `).join('')}
          ${myPlayer.hand.length === 0 ? `<div style="text-align: center; color: var(--text-secondary); padding: 20px;">No cards</div>` : ''}
        </div>
      </div>
    `;
  } else {
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('votingPhase')}</div>
        <div style="text-align: center; color: var(--text-secondary); padding: 20px;">Vote to eliminate a player</div>
      </div>
    `;
  }
}

// ============================================================================
// Game Logic - Draw Phase
// ============================================================================

function makeDrawDecision(decision) {
  const myPlayer = GameState.players[0];
  if (myPlayer.hasDrawn || myPlayer.eliminated) return;
  
  GameState.drawDecisions[myPlayer.id] = decision;
  myPlayer.hasDrawn = true;
  
  if (decision === 'draw' && GameState.deck.length > 0) {
    const card = GameState.deck.pop();
    myPlayer.hand.push(card);
  }
  
  renderGame();
  checkDrawPhaseComplete();
}

function checkDrawPhaseComplete() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const allDecided = activePlayers.every(p => p.hasDrawn);
  
  if (allDecided) {
    transitionToDiscussion();
  }
}

function transitionToDiscussion() {
  GameState.roundPhase = 'discussion';
  GameState.phaseTimer = GameState.party.roundTime || 120;
  GameState.players.forEach(p => p.hasDrawn = false);
  addChatMessage('GAME', `Discussion phase started! ${GameState.phaseTimer} seconds to discuss.`);
  renderGame();
}

// ============================================================================
// Game Logic - Discussion Phase
// ============================================================================

function setupDragAndDrop() {
  const cards = document.querySelectorAll('.card-item[draggable="true"]');
  const playerSquares = document.querySelectorAll('.player-square');
  
  cards.forEach(card => {
    card.ondragstart = (e) => {
      if (GameState.roundPhase !== 'discussion') {
        e.preventDefault();
        return;
      }
      
      card.style.opacity = '0.5';
      GameState.draggedCard = parseInt(card.dataset.cardIndex);
      e.dataTransfer.effectAllowed = 'move';
    };
    
    card.ondragend = () => {
      card.style.opacity = '1';
    };
  });
  
  playerSquares.forEach(square => {
    square.ondragover = (e) => {
      e.preventDefault();
      square.style.borderColor = 'var(--accent-color)';
    };
    
    square.ondragleave = () => {
      square.style.borderColor = 'var(--border-color)';
    };
    
    square.ondrop = (e) => {
      e.preventDefault();
      square.style.borderColor = 'var(--border-color)';
      
      const targetPlayerId = parseInt(square.dataset.playerId);
      if (GameState.draggedCard !== null) {
        playCard(GameState.draggedCard, targetPlayerId);
        GameState.draggedCard = null;
      }
    };
  });
}

function playCard(cardIndex, targetPlayerId) {
  const myPlayer = GameState.players[0];
  const card = myPlayer.hand[cardIndex];
  const targetPlayer = GameState.players.find(p => p.id === targetPlayerId);
  
  if (!card || !targetPlayer || targetPlayer.eliminated) return;
  
  applyCardEffect(card, myPlayer, targetPlayer);
  myPlayer.hand.splice(cardIndex, 1);
  
  renderGame();
  checkWinCondition();
}

function applyCardEffect(card, player, target) {
  let message = `${player.name} played ${card.title} on ${target.name}!`;
  
  switch (card.title) {
    case 'Investigate':
      message += ` ${target.name} is a ${target.role.toUpperCase()}!`;
      break;
    case 'Eliminate':
      if (!target.protected) {
        target.eliminated = true;
        message += ` ${target.name} has been eliminated! They were a ${target.role.toUpperCase()}!`;
      } else {
        message += ` But ${target.name} was protected!`;
      }
      break;
    case 'Protect':
      target.protected = true;
      message += ` ${target.name} is now protected!`;
      break;
    case 'Reveal':
      message += ` ${target.name} is revealed as ${target.role.toUpperCase()}!`;
      break;
    case 'Swap Roles':
      const tempRole = player.role;
      player.role = target.role;
      target.role = tempRole;
      message += ' Roles have been swapped!';
      break;
    default:
      message += ` Effect: ${card.desc}`;
  }
  
  addChatMessage('GAME', message);
}

// ============================================================================
// Game Logic - Voting Phase
// ============================================================================

function transitionToVoting() {
  GameState.roundPhase = 'voting';
  GameState.phaseTimer = 30;
  GameState.votes = {};
  GameState.players.forEach(p => {
    p.hasVoted = false;
    p.protected = false;
  });
  addChatMessage('GAME', 'Voting phase! Vote to eliminate a player.');
  renderGame();
  
  if (GameState.players.some(p => p.isAI && !p.eliminated)) {
    setTimeout(simulateAIVoting, 2000);
  }
}

function castVote(targetPlayerId) {
  const myPlayer = GameState.players[0];
  if (myPlayer.hasVoted || myPlayer.eliminated) return;
  
  const targetPlayer = GameState.players.find(p => p.id === targetPlayerId);
  if (!targetPlayer || targetPlayer.eliminated) return;
  
  GameState.votes[myPlayer.id] = targetPlayerId;
  myPlayer.hasVoted = true;
  
  addChatMessage('GAME', `${myPlayer.name} has voted.`);
  renderGame();
  checkVotingComplete();
}

function checkVotingComplete() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const allVoted = activePlayers.every(p => p.hasVoted);
  
  if (allVoted) {
    processVotes();
  }
}

function processVotes() {
  const voteCounts = {};
  Object.values(GameState.votes).forEach(targetId => {
    voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
  });
  
  let maxVotes = 0;
  let eliminatedId = null;
  
  Object.entries(voteCounts).forEach(([id, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      eliminatedId = parseInt(id);
    }
  });
  
  if (eliminatedId) {
    const eliminated = GameState.players.find(p => p.id === eliminatedId);
    eliminated.eliminated = true;
    addChatMessage('GAME', `${eliminated.name} was eliminated by vote! They were a ${eliminated.role.toUpperCase()}!`);
  }
  
  if (checkWinCondition()) return;
  
  setTimeout(nextRound, 3000);
}

function nextRound() {
  GameState.currentRound++;
  
  if (GameState.currentRound > GameState.totalRounds) {
    endGame('timeout');
    return;
  }
  
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.players.forEach(p => p.hasDrawn = false);
  
  addChatMessage('GAME', `Round ${GameState.currentRound} started!`);
  renderGame();
  
  if (GameState.players.some(p => p.isAI && !p.eliminated)) {
    setTimeout(simulateAIActions, 2000);
  }
}

// ============================================================================
// Win Condition
// ============================================================================

function checkWinCondition() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const agent = GameState.players.find(p => p.role === 'agent');
  
  if (agent && agent.eliminated) {
    endGame('civilians');
    return true;
  }
  
  const civilianCount = activePlayers.filter(p => p.role === 'civilian').length;
  if (civilianCount === 0) {
    endGame('agent');
    return true;
  }
  
  return false;
}

function endGame(winner) {
  if (GameState.timerInterval) {
    clearInterval(GameState.timerInterval);
    GameState.timerInterval = null;
  }
  
  let message = '';
  if (winner === 'civilians') {
    message = t('civiliansWin');
  } else if (winner === 'agent') {
    message = t('agentWins');
  } else {
    message = 'Game Over!';
  }
  
  showModal(message, [
    { text: 'Play Again', action: () => { window.location.reload(); } },
    { text: t('backToMenu'), action: () => { hideModal(); backToHome(); } }
  ]);
}

// ============================================================================
// Timer
// ============================================================================

function startTimer() {
  if (GameState.timerInterval) clearInterval(GameState.timerInterval);
  
  GameState.timerInterval = setInterval(() => {
    GameState.phaseTimer--;
    
    const timerEl = document.getElementById('timer');
    if (timerEl) {
      timerEl.textContent = `${GameState.phaseTimer}s`;
      const timerClass = GameState.phaseTimer <= 10 ? 'danger' : GameState.phaseTimer <= 30 ? 'warning' : '';
      timerEl.className = `timer-display ${timerClass}`;
    }
    
    if (GameState.phaseTimer <= 0) {
      handlePhaseTimeout();
    }
  }, 1000);
}

function handlePhaseTimeout() {
  if (GameState.roundPhase === 'draw') {
    GameState.players.filter(p => !p.eliminated && !p.hasDrawn).forEach(p => {
      GameState.drawDecisions[p.id] = 'skip';
      p.hasDrawn = true;
    });
    transitionToDiscussion();
  } else if (GameState.roundPhase === 'discussion') {
    transitionToVoting();
  } else if (GameState.roundPhase === 'voting') {
    GameState.players.filter(p => !p.eliminated && !p.hasVoted).forEach(p => {
      const activePlayers = GameState.players.filter(pl => !pl.eliminated && pl.id !== p.id);
      if (activePlayers.length > 0) {
        const randomTarget = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        GameState.votes[p.id] = randomTarget.id;
        p.hasVoted = true;
      }
    });
    processVotes();
  }
}

// ============================================================================
// AI Simulation
// ============================================================================

function simulateAIActions() {
  if (GameState.roundPhase === 'draw') {
    GameState.players.filter(p => p.isAI && !p.eliminated && !p.hasDrawn).forEach(p => {
      setTimeout(() => {
        const decision = Math.random() > 0.5 ? 'draw' : 'skip';
        GameState.drawDecisions[p.id] = decision;
        p.hasDrawn = true;
        
        if (decision === 'draw' && GameState.deck.length > 0) {
          const card = GameState.deck.pop();
          p.hand.push(card);
        }
        
        renderGame();
        checkDrawPhaseComplete();
      }, Math.random() * 3000 + 2000);
    });
  }
}

function simulateAIVoting() {
  GameState.players.filter(p => p.isAI && !p.eliminated && !p.hasVoted).forEach(p => {
    setTimeout(() => {
      const activePlayers = GameState.players.filter(pl => !pl.eliminated && pl.id !== p.id);
      if (activePlayers.length > 0) {
        const randomTarget = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        GameState.votes[p.id] = randomTarget.id;
        p.hasVoted = true;
        
        addChatMessage('GAME', `${p.name} has voted.`);
        renderGame();
        checkVotingComplete();
      }
    }, Math.random() * 3000 + 2000);
  });
}

// ============================================================================
// Chat
// ============================================================================

function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  
  if (!text) return;
  
  const myPlayer = GameState.players[0];
  addChatMessage(myPlayer.name, text);
  
  input.value = '';
  renderGame();
}

function addChatMessage(sender, text) {
  GameState.chat.push({ sender, text, time: Date.now() });
  if (GameState.chat.length > 50) {
    GameState.chat = GameState.chat.slice(-50);
  }
}

// ============================================================================
// Modal System
// ============================================================================

function showModal(message, buttons) {
  const modal = document.createElement('div');
  modal.id = 'gameModal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-title">${message}</div>
      <div class="modal-buttons">
        ${buttons.map((btn, idx) => `
          <button class="btn ${idx === 0 ? 'primary' : ''}" onclick="modalAction${idx}()">${btn.text}</button>
        `).join('')}
      </div>
    </div>
  `;
  
  buttons.forEach((btn, idx) => {
    window[`modalAction${idx}`] = btn.action;
  });
  
  document.body.appendChild(modal);
}

function hideModal() {
  const modal = document.getElementById('gameModal');
  if (modal) modal.remove();
}

// ============================================================================
// UI Helpers
// ============================================================================

function confirmLeaveGame() {
  showModal(t('areYouSure'), [
    { text: t('yes'), action: () => { leaveGame(); hideModal(); } },
    { text: t('no'), action: hideModal }
  ]);
}

function leaveGame() {
  if (GameState.timerInterval) {
    clearInterval(GameState.timerInterval);
    GameState.timerInterval = null;
  }
  backToHome();
}

function backToHome() {
  GameState.screen = 'home';
  GameState.players = [];
  GameState.chat = [];
  GameState.votes = {};
  GameState.drawDecisions = {};
  renderHome();
}

// ============================================================================
// Initialize
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  renderSplash();
});
