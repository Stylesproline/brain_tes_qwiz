
/**
 * Сервис для управления звуками и музыкой в игре.
 */
const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  hint: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  fail: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  firework: 'https://assets.mixkit.co/active_storage/sfx/2004/2004-preview.mp3',
  music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3' // Чиловая фоновая музыка
};

let soundEnabled = true;
const audioCache: Record<string, HTMLAudioElement> = {};
let musicElement: HTMLAudioElement | null = null;

export const audioService = {
  setSoundEnabled: (enabled: boolean) => {
    soundEnabled = enabled;
    if (musicElement) {
      if (enabled) musicElement.play().catch(() => {});
      else musicElement.pause();
    }
  },
  
  init: () => {
    Object.keys(SOUND_URLS).forEach(key => {
      const audio = new Audio(SOUND_URLS[key as keyof typeof SOUND_URLS]);
      audio.load();
      audioCache[key] = audio;
      
      if (key === 'music') {
        audio.loop = true;
        audio.volume = 0.3; // Музыка тише эффектов
        musicElement = audio;
      }
    });
  },

  startMusic: () => {
    if (musicElement && soundEnabled) {
      musicElement.play().catch(e => console.warn("Music play blocked", e));
    }
  },

  play: (key: keyof typeof SOUND_URLS) => {
    if (!soundEnabled || key === 'music') return;

    try {
      const audio = audioCache[key] || new Audio(SOUND_URLS[key]);
      if (!audioCache[key]) audioCache[key] = audio;
      
      audio.currentTime = 0;
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          console.warn(`Воспроизведение звука ${key} заблокировано.`);
        });
      }
    } catch (e) {
      console.error("Ошибка аудио:", e);
    }
  }
};
