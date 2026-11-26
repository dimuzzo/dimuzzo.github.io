(() => {
  'use strict';

  // 16x16 Pixel-Art Sprite Matrices & Palettes per Page Theme
  const SPRITES = {
    // HOME THEME: CORGIS & TREATS 
    corgiFace: {
      palette: {
        '.': null,
        'K': '#18181b', // dark outline / eyes / nose
        'O': '#f59e0b', // warm corgi orange
        'D': '#d97706', // shaded fur
        'W': '#fffbeb', // white blaze & muzzle
        'P': '#fb7185', // pink inner ear & tongue
      },
      grid: [
        '.KK..........KK.',
        'KOOK........KOOK',
        'KOPOK......KOPOK',
        'KOPOOKKKKKKOOPOK',
        'KOOOWWWWWWWDOOOK',
        'KOOOWWWWWWWDOOOK',
        'KOOOOWWWWWDOOOOK',
        'KOOOKKWWWWKKOOOK',
        'KOOOKKWWWWKKOOOK',
        'KWWWWWWWWWWWWWWK',
        'KWWWWWWKKWWWWWWK',
        '.KWWWWKKKKWWWWK.',
        '.KWWWWWPPWWWWWK.',
        '..KWWWWPPWWWWK..',
        '...KKKKKKKKKK...',
        '................',
      ],
    },
    corgiLoaf: {
      palette: {
        '.': null,
        'K': '#18181b',
        'O': '#f59e0b',
        'D': '#b45309',
        'W': '#fffbeb',
        'P': '#fb7185',
      },
      grid: [
        '................',
        '..KK....KK......',
        '.KOOK..KOOK.....',
        '.KOPOKKOPOK.....',
        '.KOOOWWOOOKKKK..',
        '.KOOKWWKOOOOOOK.',
        '.KWWWWWWOOOOOOWK',
        '.KWWKKWWOOOOOOWK',
        '..KWWWWDOOOOOOK.',
        '...KKKKOOOOOODK.',
        '...KWWKDDDDDDWK.',
        '...KWWK....KWWK.',
        '....KK......KK..',
        '................',
        '................',
        '................',
      ],
    },
    corgiBone: {
      palette: {
        '.': null,
        'K': '#18181b',
        'W': '#fef3c7',
        'S': '#fde68a',
      },
      grid: [
        '................',
        '................',
        '..KK........KK..',
        '.KWWK......KWWK.',
        '.KWWWK....KWWWK.',
        '..KWWWKKKKWWWK..',
        '...KWWWWWWWWK...',
        '...KSSSSSSSSK...',
        '..KSSSKKKKSSSK..',
        '.KSSSK....KSSSK.',
        '.KSSK......KSSK.',
        '..KK........KK..',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  ABOUT THEME: FASHION & STREETWEAR 
    sneaker: {
      palette: {
        '.': null,
        'K': '#18181b',
        'R': '#ff2a40',
        'W': '#fafafa',
        'G': '#94a3b8',
      },
      grid: [
        '................',
        '................',
        '......KKKKK.....',
        '.....KRRRRRK....',
        '.....KRWRWRK....',
        '....KRRRRRRK....',
        '....KRWRWRRK....',
        '...KRRRRRRRRKK..',
        '..KRRRRRRRRRRRK.',
        '.KRRRRRRRRRRRRRK',
        '.KWWWWWWWWWWWWWK',
        '.KGGGGGGGGGGGGGK',
        '..KKKKKKKKKKKKK.',
        '................',
        '................',
        '................',
      ],
    },
    hoodie: {
      palette: {
        '.': null,
        'K': '#18181b',
        'R': '#ff2a40',
        'D': '#9f1239',
        'W': '#fef3c7',
      },
      grid: [
        '.....KKKKKK.....',
        '....KRRRRRRK....',
        '..KKRRWWWWWRKK..',
        '.KRRRRRWWWRRRRK.',
        'KRRRRRRWWRRRRRRK',
        'KRRKRRRWWRRRKRRK',
        'KRRKRRRRRRRRKRRK',
        'KRRKRRRRRRRRKRRK',
        'KDDKRRRRRRRRKDDK',
        '.KK.KRRRRRRK.KK.',
        '....KRRRRRRK....',
        '....KDDDDDDK....',
        '.....KKKKKK.....',
        '................',
        '................',
        '................',
      ],
    },
    shades: {
      palette: {
        '.': null,
        'K': '#09090b',
        'B': '#38bdf8',
        'W': '#ffffff',
      },
      grid: [
        '................',
        '................',
        '................',
        '................',
        '.KKKKKKKKKKKKKK.',
        'KKKKKKKKKKKKKKKK',
        'KKWBBKKKKKKWBBKK',
        'KKBBKKKKKKKKBBKK',
        '.KKKKK....KKKKK.',
        '..KKK......KKK..',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  PROJECTS THEME: COMPUTER SCIENCE 
    crtMonitor: {
      palette: {
        '.': null,
        'K': '#18181b',
        'S': '#cbd5e1',
        'D': '#64748b',
        'G': '#34d399',
        'B': '#0f172a',
      },
      grid: [
        '..KKKKKKKKKKKK..',
        '.KSSSSSSSSSSSSK.',
        '.KSBBBBBBBBBBSK.',
        '.KSBGGGGGGGGBSK.',
        '.KSBGGBBGGGGBSK.',
        '.KSBGGGGGGGGBSK.',
        '.KSBBBBBBBBBBSK.',
        '.KSSSSSSSSSSSSK.',
        '..KKKKKKKKKKKK..',
        '.....KDDDDK.....',
        '...KKDDDDDDKK...',
        '..KKKKKKKKKKKK..',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    microchip: {
      palette: {
        '.': null,
        'K': '#18181b',
        'G': '#f59e0b',
        'C': '#334155',
        'R': '#ff2a40',
      },
      grid: [
        '....G..G..G.....',
        '...KKKKKKKKK....',
        '..KCCCCCCCCCK...',
        'GGKCCRRRRRCCKGG.',
        '..KCCRRRRRCCK...',
        'GGKCCRRRRRCCKGG.',
        '..KCCRRRRRCCK...',
        'GGKCCCCCCCCCKGG.',
        '...KKKKKKKKK....',
        '....G..G..G.....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    database: {
      palette: {
        '.': null,
        'K': '#18181b',
        'C': '#38bdf8',
        'D': '#0284c7',
        'W': '#e0f2fe',
      },
      grid: [
        '....KKKKKKKK....',
        '..KKWWWWWWWWKK..',
        '.KCCCCCCCCCCCCK.',
        '.KDDDDDDDDDDDDK.',
        '.KCCWCCCCCCCCCK.',
        '.KDDDDDDDDDDDDK.',
        '.KCCWCCCCCCCCCK.',
        '.KDDDDDDDDDDDDK.',
        '.KCCWCCCCCCCCCK.',
        '..KKDDDDDDDDKK..',
        '....KKKKKKKK....',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  EXPERIENCE THEME: WORK & EMBEDDED HARDWARE 
    briefcase: {
      palette: {
        '.': null,
        'K': '#18181b',
        'B': '#b45309',
        'L': '#d97706',
        'G': '#fde047',
      },
      grid: [
        '.....KKKKKK.....',
        '.....K....K.....',
        '..KKKKKKKKKKKK..',
        '.KLLLLLLLLLLLLK.',
        '.KLLLLLLLLLLLLK.',
        '.KLLLLLGGLLLLLK.',
        '.KBBBBBBBBBBBBK.',
        '.KBBBBBBBBBBBBK.',
        '.KBBBBBBBBBBBBK.',
        '..KKKKKKKKKKKK..',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    gear: {
      palette: {
        '.': null,
        'K': '#18181b',
        'S': '#94a3b8',
        'W': '#e2e8f0',
      },
      grid: [
        '......KKKK......',
        '....KKWWWWKK....',
        '..KKWWWWWWWWKK..',
        '.KWWWWKKKKWWWWK.',
        '.KWWWK....KWWWK.',
        'KWWWWK....KWWWWK',
        'KWWWWK....KWWWWK',
        '.KWWWK....KWWWK.',
        '.KWWWWKKKKWWWWK.',
        '..KKSSSSSSSSKK..',
        '....KKSSSSKK....',
        '......KKKK......',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    bolt: {
      palette: {
        '.': null,
        'K': '#18181b',
        'Y': '#facc15',
        'O': '#f59e0b',
      },
      grid: [
        '.......KKKK.....',
        '......KYYYK.....',
        '.....KYYYK......',
        '....KYYYYKKKK...',
        '...KYYYYYYYYK...',
        '....KKKKYYYYK...',
        '.......KOOOK....',
        '......KOOOK.....',
        '.....KOOOK......',
        '....KOOOK.......',
        '.....KKK........',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  EDUCATION THEME: UNIVERSITY & SCHOOL 
    gradCap: {
      palette: {
        '.': null,
        'K': '#18181b',
        'D': '#334155',
        'L': '#475569',
        'G': '#facc15',
      },
      grid: [
        '.......KK.......',
        '.....KKLLKK.....',
        '...KKLLLLLLKK...',
        '.KKLLLLLLLLLLKK.',
        'KLLLLLLLLLLLLLLK',
        '.KKDDDDDDDDDDKKG',
        '...KDDDDDDDDK..G',
        '...KDDDDDDDDK..G',
        '....KKKKKKKK....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    book: {
      palette: {
        '.': null,
        'K': '#18181b',
        'R': '#ff2a40',
        'W': '#fef3c7',
        'G': '#facc15',
      },
      grid: [
        '..KKKKKKKKKKK...',
        '.KRRRRRRRRRRRK..',
        '.KRRGGGGGRRRRK..',
        '.KRRRRRRRRRRRK..',
        '.KRRRRRRRRRRRK..',
        '.KRRRRRRRRRRRK..',
        '.KRRRRRRRRRRRK..',
        '.KWWWWWWWWWWWK..',
        '.KWWWWWWWWWWWK..',
        '..KKKKKKKKKKK...',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    pencil: {
      palette: {
        '.': null,
        'K': '#18181b',
        'P': '#fb7185',
        'Y': '#facc15',
        'W': '#fde68a',
      },
      grid: [
        '..........KKK...',
        '.........KPPPK..',
        '........KPPPPK..',
        '.......KYYYYK...',
        '......KYYYYK....',
        '.....KYYYYK.....',
        '....KYYYYK......',
        '...KYYYYK.......',
        '..KWWWWK........',
        '.KWWKK..........',
        '.KK.............',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  SKILLS THEME: PROGRAMMING 
    codeBrackets: {
      palette: {
        '.': null,
        'K': '#18181b',
        'R': '#ff2a40',
        'W': '#fafafa',
      },
      grid: [
        '................',
        '.......KK.......',
        '...KK.KWWK.KK...',
        '..KRRKWWK.KRRK..',
        '.KRRRKWWK..KRRK.',
        'KRRRKWWK....KRRK',
        '.KRRKWWK...KRRK.',
        '..KK.KWWK.KRRK..',
        '.....KWWK..KK...',
        '......KK........',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    terminalIcon: {
      palette: {
        '.': null,
        'K': '#18181b',
        'B': '#0f172a',
        'G': '#34d399',
        'S': '#64748b',
      },
      grid: [
        '.KKKKKKKKKKKKKK.',
        'KSSSSSSSSSSSSSSK',
        'KBBBBBBBBBBBBBBK',
        'KBBGGBBBBBBBBBBK',
        'KBBBGGBBBBBBBBBK',
        'KBBBBGGBBBBBBBBK',
        'KBBBGGBBBBBBBBBK',
        'KBBGGBBGGGGGBBBK',
        'KBBBBBBBBBBBBBBK',
        '.KKKKKKKKKKKKKK.',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    gitNode: {
      palette: {
        '.': null,
        'K': '#18181b',
        'O': '#f59e0b',
        'W': '#fafafa',
      },
      grid: [
        '....KKKK........',
        '...KOOWOK.......',
        '....KKKK........',
        '.....KK.........',
        '.....KKKKKK.....',
        '.....KK..KKKK...',
        '.....KK.KOOWOK..',
        '.....KK..KKKK...',
        '....KKKK........',
        '...KOOWOK.......',
        '....KKKK........',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },

    //  CONTACT THEME: SOCIAL & CONNECTIONS 
    envelope: {
      palette: {
        '.': null,
        'K': '#18181b',
        'W': '#fafafa',
        'S': '#cbd5e1',
        'R': '#ff2a40',
      },
      grid: [
        '................',
        '.KKKKKKKKKKKKKK.',
        'KWWWWWWWWWWWWWWK',
        'KWKKWWWWWWWWKKWK',
        'KWWWKKWWWWKKWWWK',
        'KWWWWWKKKKWWWWWK',
        'KWWWWWWKKWWWWWWK',
        'KSSSSSSSSSSSSSSK',
        '.KKKKKKKKKKKKKK.',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    paperPlane: {
      palette: {
        '.': null,
        'K': '#18181b',
        'B': '#38bdf8',
        'D': '#0284c7',
        'W': '#e0f2fe',
      },
      grid: [
        '...........KKKK.',
        '.........KKWWWK.',
        '.......KKWWWWK..',
        '.....KKWWWWBK...',
        '...KKWWWWBBK....',
        '.KKWWWWBBBK.....',
        'KWWWWBBBBK......',
        '.KKKKDDBK.......',
        '....KDDK........',
        '....KDK.........',
        '.....K..........',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    pixelCat: {
      palette: {
        '.': null,
        'K': '#09090b',
        'P': '#a855f7',
        'W': '#fafafa',
      },
      grid: [
        '..KK........KK..',
        '.KPPK......KPPK.',
        '.KPPPKKKKKKPPPK.',
        '.KPPPPPPPPPPPPK.',
        'KPPPPPPPPPPPPPPK',
        'KPPWWPPPPPPWWPPK',
        'KPPWWPPPPPPWWPPK',
        'KPPPPPPPPPPPPPPK',
        '.KPPPPWWWWPPPPK.',
        '..KKKK....KKKK..',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
  };

  const THEME_SPRITE_SETS = {
    corgi: ['corgiFace', 'corgiLoaf', 'corgiBone'],
    fashion: ['sneaker', 'hoodie', 'shades'],
    cs: ['crtMonitor', 'microchip', 'database'],
    work: ['briefcase', 'gear', 'bolt'],
    education: ['gradCap', 'book', 'pencil'],
    skills: ['codeBrackets', 'terminalIcon', 'gitNode'],
    contact: ['envelope', 'paperPlane', 'pixelCat'],
  };

  // Pre-render a sprite matrix onto an offscreen crisp pixel canvas
  function bakeSpriteCanvas(spriteDef, scale = 4) {
    const rows = spriteDef.grid.length;
    const cols = spriteDef.grid[0].length;
    const off = document.createElement('canvas');
    off.width = cols * scale;
    off.height = rows * scale;
    const ctx = off.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    for (let y = 0; y < rows; y++) {
      const row = spriteDef.grid[y];
      for (let x = 0; x < cols; x++) {
        const ch = row[x];
        const color = spriteDef.palette[ch];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    return off;
  }

  // Mount crisp pixel sprites into the Hero Corgi Stage & Floating Corgi Buddy
  function mountMascots() {
    const heroStage = document.getElementById('hero-corgi-stage');
    if (heroStage) {
      const c1 = bakeSpriteCanvas(SPRITES.corgiFace, 7);
      const c2 = bakeSpriteCanvas(SPRITES.corgiLoaf, 7);
      c1.style.imageRendering = 'pixelated';
      c2.style.imageRendering = 'pixelated';
      heroStage.appendChild(c1);

      let frame = 0;
      setInterval(() => {
        frame = 1 - frame;
        heroStage.innerHTML = '';
        heroStage.appendChild(frame === 0 ? c1 : c2);
      }, 900);

      heroStage.addEventListener('click', () => {
        playRetroBeep(520, 0.08);
        setTimeout(() => playRetroBeep(680, 0.1), 80);
      });
    }

    const buddyBox = document.getElementById('corgi-buddy-sprite');
    const buddyWrap = document.getElementById('corgi-buddy');
    if (buddyBox && buddyWrap) {
      const miniCorgi = bakeSpriteCanvas(SPRITES.corgiFace, 3);
      miniCorgi.style.imageRendering = 'pixelated';
      buddyBox.appendChild(miniCorgi);

      const triggerBark = () => {
        buddyWrap.classList.remove('barking');
        void buddyWrap.offsetWidth;
        buddyWrap.classList.add('barking');
        playRetroBeep(580, 0.07);
        setTimeout(() => playRetroBeep(780, 0.09), 75);
      };

      buddyWrap.addEventListener('click', triggerBark);
      buddyWrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerBark();
        }
      });
    }
  }

  // Lightweight Web Audio API 8-Bit Sound Synthesizer (user-toggled)
  let audioCtx = null;
  let sfxEnabled = localStorage.getItem('dimuzzo_sfx') === 'on';

  function playRetroBeep(freq = 440, duration = 0.06) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Ignore audio errors if blocked by browser policy
    }
  }

  // Background Canvas Engine: Spinning 8-Bit Icons on Themed Stages
  function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const theme = document.body.dataset.theme || 'corgi';
    const spriteKeys = THEME_SPRITE_SETS[theme] || THEME_SPRITE_SETS.corgi;
    const bakedPool = spriteKeys.map((key) => bakeSpriteCanvas(SPRITES[key], 4));

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let spinEnabled = localStorage.getItem('dimuzzo_spin') !== 'off' && !prefersReduced;

    const motionBtn = document.getElementById('toggle-motion');
    const updateMotionUI = () => {
      if (!motionBtn) return;
      motionBtn.setAttribute('aria-pressed', String(spinEnabled));
      motionBtn.querySelector('span').textContent = spinEnabled ? 'SPIN: ON' : 'SPIN: OFF';
    };
    updateMotionUI();

    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        spinEnabled = !spinEnabled;
        localStorage.setItem('dimuzzo_spin', spinEnabled ? 'on' : 'off');
        updateMotionUI();
        playRetroBeep(spinEnabled ? 660 : 330, 0.06);
      });
    }

    const sfxBtn = document.getElementById('toggle-sfx');
    const updateSfxUI = () => {
      if (!sfxBtn) return;
      sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
      sfxBtn.querySelector('span').textContent = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
      const icon = sfxBtn.querySelector('i');
      if (icon) {
        icon.className = sfxEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
      }
    };
    updateSfxUI();

    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        localStorage.setItem('dimuzzo_sfx', sfxEnabled ? 'on' : 'off');
        updateSfxUI();
        if (sfxEnabled) playRetroBeep(740, 0.08);
      });
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const count = Math.min(24, Math.max(12, Math.floor((width * height) / 68000)));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() < 0.5 ? -1 : 1) * (0.008 + Math.random() * 0.014),
        scale: 0.75 + Math.random() * 0.65,
        alpha: 0.22 + Math.random() * 0.22,
        sprite: bakedPool[i % bakedPool.length],
      });
    }

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function renderLoop() {
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = false;

      for (const p of particles) {
        if (spinEnabled) {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.vAngle;

          const pad = 60;
          if (p.x < -pad) p.x = width + pad;
          if (p.x > width + pad) p.x = -pad;
          if (p.y < -pad) p.y = height + pad;
          if (p.y > height + pad) p.y = -pad;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(Math.round(p.x), Math.round(p.y));
        ctx.rotate(p.angle);
        const drawW = p.sprite.width * p.scale;
        const drawH = p.sprite.height * p.scale;
        ctx.drawImage(p.sprite, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      requestAnimationFrame(renderLoop);
    }

    requestAnimationFrame(renderLoop);
  }

  // Graceful inline SVG fallback if project preview images are missing locally
  function initImageFallbacks() {
    const imgs = document.querySelectorAll('img[data-fallback]');
    imgs.forEach((img) => {
      img.addEventListener('error', () => {
        const type = img.dataset.fallback;
        const label = type === 'sinner' ? 'SINNER TRACKER // 8-BIT HUD' : 'SPATIAL BENCHMARK // DUCKDB vs POSTGIS';
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="280" viewBox="0 0 480 280">
          <rect width="480" height="280" fill="#0d0d14"/>
          <rect x="12" y="12" width="456" height="256" fill="none" stroke="#ff2a40" stroke-width="4" stroke-dasharray="8 4"/>
          <text x="240" y="135" fill="#fef3c7" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">${label}</text>
          <text x="240" y="165" fill="#f59e0b" font-family="monospace" font-size="13" text-anchor="middle">[PLACE assets/ FOLDER NEXT TO HTML]</text>
        </svg>`;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      }, { once: true });
    });
  }

  // One-click Copy Email helper on Contact page
  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const feedback = document.getElementById('copy-feedback');
    if (!btn || !feedback) return;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'ale03dex5@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = 'COPIED TO CLIPBOARD!';
        playRetroBeep(880, 0.08);
      } catch (_) {
        feedback.textContent = email;
      }
      setTimeout(() => {
        feedback.textContent = '';
      }, 3000);
    });
  }

  // Subtle retro hover blip on navigation & stage cards
  function initHoverSounds() {
    document.querySelectorAll('.stage-card, .pixel-btn, .nav-links a').forEach((el) => {
      el.addEventListener('mouseenter', () => playRetroBeep(480, 0.025));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountMascots();
    initBackgroundCanvas();
    initImageFallbacks();
    initCopyEmail();
    initHoverSounds();
  });
})();
