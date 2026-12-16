(() => {
  'use strict';

  function startApp() {
    const $ = (id) => document.getElementById(id);
    const on = (id, evt, fn) => {
      const el = $(id);
      if (el) el.addEventListener(evt, fn);
    };

    const canvas = $('game-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const videoEl = $('camera-feed');

    // =========================================================================
    // 1. ฐานข้อมูลหลักสูตร & สัตว์ทะเล
    // =========================================================================
    const CURRICULUM = {
      animals: {
        turtle: {
          name: 'น้องเต่าทะเล',
          foodName: 'สาหร่ายทะเล',
          greeting: 'สวัสดี น้องเต่าทะเลพร้อมว่ายน้ำแล้ว'
        },
        clownfish: {
          name: 'ปลาการ์ตูน',
          foodName: 'กุ้งน้อย',
          greeting: 'สวัสดี ปลาการ์ตูนพร้อมผจญภัยแล้ว'
        },
        whale: {
          name: 'ลูกวาฬน้อย',
          foodName: 'ปลาตัวเล็ก',
          greeting: 'สวัสดี ลูกวาฬน้อยพร้อมลุยแล้ว'
        }
      },
      vowels: [
        ['อะ', 'อะ', 'สระอะ • เปล่งเสียง "อะ..."'],
        ['อา', 'อา', 'สระอา • ลากเสียง "อาาา..."'],
        ['อิ', 'อิ', 'สระอิ • เปล่งเสียง "อิ..."'],
        ['อี', 'อี', 'สระอี • ลากเสียง "อีีี..."'],
        ['อึ', 'อึ', 'สระอึ • เปล่งเสียง "อึ..."'],
        ['อือ', 'อือ', 'สระอือ • ลากเสียง "อือออ..."'],
        ['อุ', 'อุ', 'สระอุ • เปล่งเสียง "อุ..."'],
        ['อู', 'อู', 'สระอู • ลากเสียง "อููู..."'],
        ['เอะ', 'เอะ', 'สระเอะ • เปล่งเสียง "เอะ..."'],
        ['เอ', 'เอ', 'สระเอ • ลากเสียง "เอออ..."'],
        ['แอะ', 'แอะ', 'สระแอะ • เปล่งเสียง "แอะ..."'],
        ['แอ', 'แอ', 'สระแอ • ลากเสียง "แแแ..."'],
        ['โอะ', 'โอะ', 'สระโอะ • เปล่งเสียง "โอะ..."'],
        ['โอ', 'โอ', 'สระโอ • ลากเสียง "โอออ..."'],
        ['เอาะ', 'เอาะ', 'สระเอาะ • เปล่งเสียง "เอาะ..."'],
        ['ออ', 'ออ', 'สระออ • ลากเสียง "ออออ..."'],
        ['เออะ', 'เออะ', 'สระเออะ • เปล่งเสียง "เออะ..."'],
        ['เออ', 'เออ', 'สระเออ • ลากเสียง "เอออ..."'],
        ['เอีย', 'เอีย', 'สระเอีย • ลากเสียง "เอียย..."'],
        ['เอือ', 'เอือ', 'สระเอือ • ลากเสียง "เอืออ..."'],
        ['อัว', 'อัว', 'สระอัว • ลากเสียง "อัวว..."'],
        ['อำ', 'อำ', 'สระอำ • ลากเสียง "อำมม..."'],
        ['ใอ', 'ไอ', 'สระใอ • เปล่งเสียง "ใอ..."'],
        ['ไอ', 'ไอ', 'สระไอ • เปล่งเสียง "ไอ..."'],
        ['เอา', 'เอา', 'สระเอา • ลากเสียง "เอาา..."']
      ].map(([char, speak, hint]) => ({ char, speak, hint, lang: 'th-TH' })),
      consonants: [
        ['ก','กอ ไก่'],['ข','ขอ ไข่'],['ฃ','ฃอ ฃวด'],['ค','คอ ควาย'],['ฅ','ฅอ ฅน'],['ฆ','ฆอ ระฆัง'],
        ['ง','งอ งู'],['จ','จอ จาน'],['ฉ','ฉอ ฉิ่ง'],['ช','ชอ ช้าง'],['ซ','ซอ โซ่'],['ฌ','ฌอ เฌอ'],
        ['ญ','ญอ หญิง'],['ฎ','ฎอ ชฎา'],['ฏ','ฏอ ปฏัก'],['ฐ','ฐอ ฐาน'],['ฑ','ฑอ มณโฑ'],['ฒ','ฒอ ผู้เฒ่า'],
        ['ณ','ณอ เณร'],['ด','ดอ เด็ก'],['ต','ตอ เต่า'],['ถ','ถอ ถุง'],['ท','ทอ ทหาร'],['ธ','ธอ ธง'],
        ['น','นอ หนู'],['บ','บอ ใบไม้'],['ป','ปอ ปลา'],['ผ','ผอ ผึ้ง'],['ฝ','ฝอ ฝา'],['พ','พอ พาน'],
        ['ฟ','ฟอ ฟัน'],['ภ','ภอ สำเภา'],['ม','มอ ม้า'],['ย','ยอ ยักษ์'],['ร','รอ เรือ'],['ล','ลอ ลิง'],
        ['ว','วอ แหวน'],['ศ','ศอ ศาลา'],['ษ','ษอ ฤๅษี'],['ส','สอ เสือ'],['ห','หอ หีบ'],['ฬ','ฬอ จุฬา'],
        ['อ','ออ อ่าง'],['ฮ','ฮอ นกฮูก']
      ].map(([char, name]) => ({ char, speak: name, hint: name, lang: 'th-TH' })),
      english: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) => ({
        char: ch + ch.toLowerCase(),
        speak: ch,
        hint: `ตัวอักษร ${ch} • ออกเสียง "${ch}"`,
        lang: 'en-US'
      }))
    };

    function normalizeAnimal(key) {
      if (CURRICULUM.animals[key]) return key;
      if (key === 'cat') return 'clownfish';
      if (key === 'bear') return 'whale';
      return 'turtle';
    }

    // =========================================================================
    // 2. จัดการข้อมูลผู้ใช้ (LocalStorage) & อนิเมชันหน้าเริ่มเว็บ
    // =========================================================================
    const DB_KEY = 'ar_speech_students_v5';
    const PIN_KEY = 'ar_speech_pin_v5';

    function loadDB() {
      try { return JSON.parse(localStorage.getItem(DB_KEY)) || {}; }
      catch (_) { return {}; }
    }
    function saveDB(db) {
      try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
      catch (_) {}
    }
    function getPin() {
      try { return localStorage.getItem(PIN_KEY) || '1234'; }
      catch (_) { return '1234'; }
    }

    async function initIntroMedia() {
      const tryLoad = async (url, kind) => {
        try {
          const res = await fetch(url, { method: 'HEAD' });
          if (!res.ok) return false;
          const fallback = $('intro-svg-fallback');
          if (kind === 'video') {
            const vid = $('intro-media-video');
            if (vid) {
              vid.src = url;
              vid.classList.remove('hidden');
              vid.play().catch(() => {});
            }
          } else {
            const img = $('intro-media-img');
            if (img) {
              img.src = url;
              img.classList.remove('hidden');
            }
          }
          if (fallback) fallback.classList.add('hidden');
          return true;
        } catch (_) {
          return false;
        }
      };
      if (await tryLoad('./intro.mp4', 'video')) return;
      if (await tryLoad('./intro.gif', 'image')) return;
      if (await tryLoad('./login-bg.mp4', 'video')) return;
      if (await tryLoad('./login-bg.gif', 'image')) return;
      if (await tryLoad('./login-bg.webp', 'image')) return;
      if (await tryLoad('./login-bg.jpg', 'image')) return;
      await tryLoad('./videoframe_10001.jpg', 'image');
    }

    // =========================================================================
    // 3. สถานะของเกม
    // =========================================================================
    let currentUser = null;
    let pendingStudent = null;
    let selectedCharAnimal = 'turtle';
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let lastMilestoneStep = 0;

    const state = {
      category: 'vowels',
      index: 1,
      animal: 'turtle',
      progress: 0,
      foodEaten: false,
      completed: false,
      isListening: false,
      isHoldingWalk: false,
      isVocalizing: false,
      volume: 0,
      threshold: 14,
      targetDuration: 6,
      continuousSec: 0,
      arEnabled: false,
      rearCamera: true,
      sfxEnabled: true,
      calmMode: false,
      autoSpeak: false,
      time: 0,
      swimPhase: 0,
      swimBob: 0,
      blinkTimer: 2.6,
      isBlinking: false,
      particles: [],
      bubbles: Array.from({ length: 24 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 3 + Math.random() * 6,
        spd: 22 + Math.random() * 34,
        wobble: Math.random() * Math.PI * 2
      })),
      reefBubbles: []
    };

    let audioCtx = null;
    let analyser = null;
    let micStream = null;
    let timeDomainBuf = null;
    let camStream = null;
    let toastTimer = null;

    function showToast(msg) {
      const el = $('toast-msg');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }

    function currentItem() {
      const list = CURRICULUM[state.category] || CURRICULUM.vowels;
      return list[state.index] || list[0];
    }

    // =========================================================================
    // 4. ระบบเสียงสังเคราะห์ใต้น้ำ & เสียงพูด (SoundFX)
    // =========================================================================
    function ensureAudioCtx() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }

    const SoundFX = {
      bubblePop(baseFreq = 460) {
        if (!state.sfxEnabled) return;
        const ac = ensureAudioCtx();
        if (!ac) return;
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.11);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      },

      playNotes(notes, type = 'sine', spacing = 0.09, dur = 0.18, vol = 0.14) {
        if (!state.sfxEnabled) return;
        const ac = ensureAudioCtx();
        if (!ac) return;
        const now = ac.currentTime;
        notes.forEach((freq, i) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now + i * spacing);
          gain.gain.setValueAtTime(0.001, now + i * spacing);
          gain.gain.exponentialRampToValueAtTime(vol, now + i * spacing + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * spacing + dur);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now + i * spacing);
          osc.stop(now + i * spacing + dur + 0.03);
        });
      },

      animalPreview(animalKey) {
        if (animalKey === 'turtle') {
          this.playNotes([392, 493.88, 587.33], 'triangle', 0.1, 0.24, 0.16);
        } else if (animalKey === 'clownfish') {
          this.playNotes([523.25, 659.25, 783.99, 1046.5], 'sine', 0.07, 0.15, 0.14);
        } else {
          this.playNotes([261.63, 329.63, 392.0, 523.25], 'sine', 0.12, 0.30, 0.16);
        }
      },

      diveStart() {
        this.playNotes([330, 440, 554.37, 659.25, 880], 'sine', 0.06, 0.18, 0.13);
      },

      stepPearl(stepIdx) {
        const scale = [523, 554, 587, 622, 659, 698, 740, 784, 830, 880, 932, 987, 1046];
        const f = scale[stepIdx % scale.length];
        this.bubblePop(f);
      },

      eatFood() {
        this.playNotes([587.33, 783.99, 987.77, 1174.66], 'triangle', 0.065, 0.20, 0.16);
      },

      victoryFanfare() {
        this.playNotes([523.25, 659.25, 783.99, 1046.5, 1318.5], 'triangle', 0.09, 0.28, 0.18);
      }
    };

    function speakText(text, lang = 'th-TH', rate = 0.88) {
      if (!('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = rate;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }

    function speakCurrent() {
      const item = currentItem();
      SoundFX.bubblePop(540);
      speakText(item.speak, item.lang, 0.85);
    }

    // =========================================================================
    // 5. ระบบไมโครโฟน
    // =========================================================================
    async function toggleMic() {
      if (state.isListening) {
        stopMic();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('เบราว์เซอร์ไม่รองรับไมโครโฟน (ใช้ปุ่ม "กดค้างว่าย" แทนได้)');
        return;
      }
      try {
        const ac = ensureAudioCtx();
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        const source = ac.createMediaStreamSource(micStream);
        analyser = ac.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.4;
        source.connect(analyser);
        timeDomainBuf = new Uint8Array(analyser.fftSize);

        state.isListening = true;
        updateMicUI();
        showToast('เปิดไมโครโฟนแล้ว ลองเปล่งเสียงต่อเนื่องได้เลย');
      } catch (_) {
        showToast('กรุณาอนุญาตการใช้ไมโครโฟน หรือใช้ปุ่ม "กดค้างว่าย" ทดสอบ');
      }
    }

    function stopMic() {
      state.isListening = false;
      state.volume = 0;
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      analyser = null;
      updateMicUI();
    }

    function readMicVolume() {
      if (!state.isListening || !analyser || !timeDomainBuf) return 0;
      analyser.getByteTimeDomainData(timeDomainBuf);
      let sumSq = 0;
      for (let i = 0; i < timeDomainBuf.length; i++) {
        const v = (timeDomainBuf[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / timeDomainBuf.length);
      return Math.min(100, rms * 260);
    }

    function updateMicUI() {
      const btn = $('btn-mic-toggle');
      if (!btn) return;
      if (state.isListening) {
        btn.textContent = 'หยุดไมโครโฟน';
        btn.classList.add('listening');
      } else {
        btn.textContent = 'เริ่มฝึกเปล่งเสียง';
        btn.classList.remove('listening');
      }
    }

    // =========================================================================
    // 6. ระบบกล้อง AR
    // =========================================================================
    async function toggleAR() {
      SoundFX.bubblePop(500);
      if (state.arEnabled) {
        stopCamera();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('อุปกรณ์นี้ไม่รองรับการเปิดกล้อง AR');
        return;
      }
      const prefFacing = state.rearCamera ? 'environment' : 'user';
      try {
        try {
          camStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: prefFacing } },
            audio: false
          });
        } catch (_) {
          camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
        if (videoEl) {
          videoEl.srcObject = camStream;
          await videoEl.play();
          videoEl.classList.add('active');
        }
        state.arEnabled = true;
        const arBtn = $('btn-ar-toggle');
        if (arBtn) {
          arBtn.textContent = 'ปิดกล้อง AR';
          arBtn.classList.add('active-ar');
        }
        showToast('เปิดโหมด AR ใต้ทะเลแล้ว');
      } catch (_) {
        showToast('ไม่สามารถเปิดกล้องได้ กรุณาตรวจสอบสิทธิ์กล้อง');
      }
    }

    function stopCamera() {
      if (camStream) {
        camStream.getTracks().forEach((t) => t.stop());
        camStream = null;
      }
      if (videoEl) {
        videoEl.srcObject = null;
        videoEl.classList.remove('active');
      }
      state.arEnabled = false;
      const arBtn = $('btn-ar-toggle');
      if (arBtn) {
        arBtn.textContent = 'โหมด AR';
        arBtn.classList.remove('active-ar');
      }
    }

    // =========================================================================
    // 7. ขั้นตอนที่ 1 -> ขั้นตอนที่ 2 -> ขั้นตอนที่ 3
    // =========================================================================
    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, (m) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[m]));
    }

    function renderSavedProfiles() {
      const box = $('saved-profiles-box');
      const container = $('saved-profiles-list');
      if (!box || !container) return;

      const db = loadDB();
      const list = Object.values(db).sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0));
      container.innerHTML = '';

      if (!list.length) {
        box.style.display = 'none';
        return;
      }
      box.style.display = 'block';

      list.forEach((stu) => {
        const safeAnimal = normalizeAnimal(stu.animal);
        const row = document.createElement('div');
        row.className = 'saved-profile-row';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'saved-profile-item';
        const animalName = CURRICULUM.animals[safeAnimal].name;
        btn.innerHTML = `<span><strong>${escapeHtml(stu.name)}</strong> ${stu.classroom ? `(${escapeHtml(stu.classroom)})` : ''} • ${animalName}</span><span class="star-badge">★ ${stu.stars || 0}</span>`;
        btn.addEventListener('click', () => {
          proceedToCharacterSelect(stu.name, stu.classroom, safeAnimal);
        });

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'del-profile-btn';
        del.title = 'ลบโปรไฟล์นี้';
        del.textContent = '×';
        del.addEventListener('click', () => {
          if (!confirm(`ลบข้อมูลของ "${stu.name}" ออกจากเครื่องนี้?`)) return;
          const fresh = loadDB();
          delete fresh[stu.id];
          saveDB(fresh);
          renderSavedProfiles();
        });

        row.appendChild(btn);
        row.appendChild(del);
        container.appendChild(row);
      });
    }

    function proceedToCharacterSelect(rawName, rawClass, preferredAnimal) {
      const name = (rawName || '').trim();
      const errEl = $('student-err-msg');
      const nameInput = $('input-student-name');

      if (!name) {
        if (errEl) errEl.textContent = 'กรุณาพิมพ์ชื่อนักเรียนก่อนกดถัดไป';
        if (nameInput) {
          nameInput.classList.add('err');
          nameInput.focus();
        }
        showToast('กรุณาพิมพ์ชื่อนักเรียนก่อนกดถัดไป');
        return;
      }

      if (errEl) errEl.textContent = '';
      if (nameInput) nameInput.classList.remove('err');

      const db = loadDB();
      const existing = db[name.toLowerCase()];
      const initialAnimal = normalizeAnimal(preferredAnimal || existing?.animal || 'turtle');

      pendingStudent = {
        name,
        classroom: (rawClass || existing?.classroom || '').trim(),
        animal: initialAnimal
      };
      selectedCharAnimal = initialAnimal;

      SoundFX.bubblePop(520);

      if ($('char-welcome-title')) {
        $('char-welcome-title').textContent = `สวัสดี ${name}! เลือกเพื่อนสัตว์ทะเลคู่ใจ`;
      }
      document.querySelectorAll('#character-grid .char-select-card').forEach((card) => {
        card.classList.toggle('selected', card.dataset.animal === selectedCharAnimal);
      });

      if ($('login-screen')) $('login-screen').classList.add('hidden');
      if ($('character-screen')) $('character-screen').classList.remove('hidden');

      setTimeout(() => {
        SoundFX.animalPreview(selectedCharAnimal);
        speakText(CURRICULUM.animals[selectedCharAnimal].greeting, 'th-TH', 0.92);
      }, 180);
    }

    function completeLoginAndStart() {
      if (!pendingStudent) return;
      const safeAnimal = normalizeAnimal(selectedCharAnimal);
      const id = pendingStudent.name.toLowerCase();
      const db = loadDB();

      if (!db[id]) {
        db[id] = {
          id,
          name: pendingStudent.name,
          classroom: pendingStudent.classroom,
          animal: safeAnimal,
          stars: 0,
          mastered: [],
          totalSeconds: 0,
          sessions: 0,
          lastSeen: Date.now()
        };
      } else {
        db[id].name = pendingStudent.name;
        if (pendingStudent.classroom) db[id].classroom = pendingStudent.classroom;
        db[id].animal = safeAnimal;
        db[id].lastSeen = Date.now();
      }
      db[id].sessions = (db[id].sessions || 0) + 1;
      saveDB(db);

      currentUser = db[id];
      state.animal = safeAnimal;

      SoundFX.diveStart();
      if ($('character-screen')) $('character-screen').classList.add('hidden');
      if ($('game-ui')) $('game-ui').classList.remove('hidden');

      syncHUD();
      syncSettingsUI();
      resetMission();
      showToast(`ดำน้ำไปกับ${CURRICULUM.animals[safeAnimal].name}กันเลย!`);
    }

    function recordCompletion() {
      if (!currentUser) return;
      const db = loadDB();
      const stu = db[currentUser.id];
      if (!stu) return;

      const code = `${state.category}:${currentItem().char}`;
      stu.stars = (stu.stars || 0) + 1;
      stu.totalSeconds = Number(((stu.totalSeconds || 0) + state.continuousSec).toFixed(1));
      if (!Array.isArray(stu.mastered)) stu.mastered = [];
      if (!stu.mastered.includes(code)) stu.mastered.push(code);
      stu.lastSeen = Date.now();

      saveDB(db);
      currentUser = stu;
      syncHUD();
      renderLetterGrid();
    }

    function openTeacherDashboard() {
      const body = $('teacher-report-body');
      const modal = $('teacher-modal');
      if (!body || !modal) return;

      const db = loadDB();
      const students = Object.values(db).sort((a, b) => (b.stars || 0) - (a.stars || 0));
      const totalStars = students.reduce((s, x) => s + (x.stars || 0), 0);
      const totalSec = students.reduce((s, x) => s + (x.totalSeconds || 0), 0);

      let html = `
        <div class="kpi-grid">
          <div class="kpi-box"><div class="kpi-val">${students.length}</div><div class="kpi-lbl">นักเรียนทั้งหมด (คน)</div></div>
          <div class="kpi-box"><div class="kpi-val">★ ${totalStars}</div><div class="kpi-lbl">ดาวสะสมรวม</div></div>
          <div class="kpi-box"><div class="kpi-val">${totalSec.toFixed(1)} วิ</div><div class="kpi-lbl">เวลาเปล่งเสียงรวม</div></div>
        </div>
      `;

      if (!students.length) {
        html += '<p style="text-align:center;color:var(--ink-soft);padding:18px;">ยังไม่มีประวัติการฝึกของนักเรียน</p>';
      } else {
        html += `
          <table class="report-table">
            <thead><tr><th>ชื่อนักเรียน</th><th>ห้อง</th><th>ดาว</th><th>ผ่านแล้ว</th><th>เวลารวม</th></tr></thead>
            <tbody>
              ${students.map((s) => `
                <tr>
                  <td><strong>${escapeHtml(s.name)}</strong></td>
                  <td>${escapeHtml(s.classroom || '-')}</td>
                  <td>★ ${s.stars || 0}</td>
                  <td>${(s.mastered || []).length} ตัว</td>
                  <td>${Number(s.totalSeconds || 0).toFixed(1)} วิ</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `;
      }

      body.innerHTML = html;
      modal.classList.add('open');
    }

    function exportCSV() {
      const students = Object.values(loadDB());
      if (!students.length) {
        showToast('ยังไม่มีข้อมูลสำหรับส่งออก');
        return;
      }
      const headers = ['ชื่อนักเรียน', 'ห้องเรียน', 'สัตว์ทะเลประจำตัว', 'ดาวสะสม', 'จำนวนตัวอักษรที่ผ่าน', 'เวลาเปล่งเสียงรวม(วินาที)', 'เข้าฝึก(ครั้ง)'];
      const rows = [headers.join(',')];
      students.forEach((s) => {
        const safeA = normalizeAnimal(s.animal);
        const cols = [
          `"${String(s.name || '').replace(/"/g, '""')}"`,
          `"${String(s.classroom || '-').replace(/"/g, '""')}"`,
          `"${CURRICULUM.animals[safeA].name}"`,
          s.stars || 0,
          (s.mastered || []).length,
          Number(s.totalSeconds || 0).toFixed(1),
          s.sessions || 1
        ];
        rows.push(cols.join(','));
      });

      const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `รายงานฝึกเปล่งเสียง_ท้องทะเล_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('ดาวน์โหลดไฟล์รายงาน Excel (.csv) เรียบร้อย');
    }

    // =========================================================================
    // 8. ควบคุม UI และภารกิจ
    // =========================================================================
    function syncHUD() {
      const item = currentItem();
      if ($('letter-main')) $('letter-main').textContent = item.char;
      if ($('letter-sub')) $('letter-sub').textContent = item.hint;
      if ($('hud-animal-label')) {
        $('hud-animal-label').textContent = CURRICULUM.animals[state.animal]?.name || 'น้องเต่าทะเล';
      }
      if (currentUser) {
        if ($('hud-name')) $('hud-name').textContent = currentUser.name;
        if ($('hud-stars')) $('hud-stars').textContent = `★ ${currentUser.stars || 0}`;
      }
      if ($('step-food')) $('step-food').classList.toggle('done', state.foodEaten);
      if ($('step-home')) $('step-home').classList.toggle('done', state.completed);
      if ($('meter-threshold')) $('meter-threshold').style.left = `${Math.min(92, state.threshold * 1.8)}%`;
    }

    function renderLetterGrid() {
      const grid = $('letter-grid');
      if (!grid) return;
      grid.innerHTML = '';
      const mastered = currentUser?.mastered || [];
      CURRICULUM[state.category].forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'letter-tile';
        if (idx === state.index) btn.classList.add('selected');
        if (mastered.includes(`${state.category}:${item.char}`)) btn.classList.add('mastered');
        btn.textContent = item.char;
        btn.addEventListener('click', () => {
          SoundFX.bubblePop(560);
          state.index = idx;
          resetMission();
          syncHUD();
          renderLetterGrid();
          if (state.autoSpeak) speakCurrent();
        });
        grid.appendChild(btn);
      });
    }

    function syncSettingsUI() {
      document.querySelectorAll('#animal-choices .chip').forEach((c) => {
        c.classList.toggle('selected', c.dataset.animal === state.animal);
      });
      document.querySelectorAll('#category-choices .chip').forEach((c) => {
        c.classList.toggle('selected', c.dataset.cat === state.category);
      });
      if ($('range-threshold')) $('range-threshold').value = state.threshold;
      if ($('threshold-val-label')) {
        $('threshold-val-label').textContent = state.threshold <= 10 ? 'ไวมาก' : state.threshold <= 22 ? 'ปานกลาง' : 'ต้องพูดดัง';
      }
      if ($('range-duration')) $('range-duration').value = state.targetDuration;
      if ($('duration-val-label')) $('duration-val-label').textContent = `${state.targetDuration} วินาที`;
      renderLetterGrid();
    }

    function resetMission() {
      state.progress = 0;
      state.foodEaten = false;
      state.completed = false;
      state.continuousSec = 0;
      state.particles = [];
      lastMilestoneStep = 0;
      if ($('celebration-banner')) $('celebration-banner').classList.remove('show');
      if ($('sustain-timer')) $('sustain-timer').textContent = '0.0 วิ';
      syncHUD();
    }

    function stepLetter(delta) {
      SoundFX.bubblePop(520);
      const list = CURRICULUM[state.category];
      state.index = (state.index + delta + list.length) % list.length;
      resetMission();
      renderLetterGrid();
      if (state.autoSpeak) speakCurrent();
    }

    function spawnBurst(x, y, colors, count = 20) {
      if (state.calmMode) count = Math.floor(count / 2);
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const spd = 55 + Math.random() * 130;
        state.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          size: 4 + Math.random() * 6,
          color: colors[i % colors.length],
          life: 1
        });
      }
    }

    // =========================================================================
    // 9. วาดฉากโลกใต้ท้องทะเล (Canvas 2D + AR Overlay)
    // =========================================================================
    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getPathPoint(t) {
      const startX = Math.max(82, viewW * 0.14);
      const endX = Math.min(viewW - 96, viewW * 0.84);
      const baseY = viewH * 0.62;
      const x = startX + (endX - startX) * t;
      const wave = Math.sin(t * Math.PI * 1.1) * Math.min(38, viewH * 0.05);
      return { x, y: baseY - wave };
    }

    function drawBackground() {
      if (state.arEnabled || !ctx) return;

      const ocean = ctx.createLinearGradient(0, 0, 0, viewH);
      ocean.addColorStop(0, '#5AD2EC');
      ocean.addColorStop(0.28, '#2398BF');
      ocean.addColorStop(0.72, '#0E5D85');
      ocean.addColorStop(1, '#083B5B');
      ctx.fillStyle = ocean;
      ctx.fillRect(0, 0, viewW, viewH);

      if (!state.calmMode) {
        ctx.save();
        for (let i = 0; i < 4; i++) {
          const bx = viewW * (0.16 + i * 0.23) + Math.sin(state.time * 0.6 + i) * 26;
          const rayGrad = ctx.createLinearGradient(bx, 0, bx - 60, viewH * 0.72);
          rayGrad.addColorStop(0, 'rgba(214, 250, 255, 0.24)');
          rayGrad.addColorStop(1, 'rgba(214, 250, 255, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(bx - 24, 0);
          ctx.lineTo(bx + 42, 0);
          ctx.lineTo(bx - 30, viewH * 0.76);
          ctx.lineTo(bx - 125, viewH * 0.76);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      drawReefHill(viewH * 0.73, 42, '#0E5274', 0.4);
      drawReefHill(viewH * 0.79, 28, '#136788', 2.0);

      const sand = ctx.createLinearGradient(0, viewH * 0.76, 0, viewH);
      sand.addColorStop(0, '#E8D5A8');
      sand.addColorStop(0.5, '#D4BA82');
      sand.addColorStop(1, '#B5965E');
      ctx.fillStyle = sand;
      ctx.beginPath();
      ctx.moveTo(0, viewH);
      for (let x = 0; x <= viewW + 40; x += 40) {
        const y = viewH * 0.80 + Math.sin(x * 0.006) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(viewW, viewH);
      ctx.closePath();
      ctx.fill();

      drawKelp(viewW * 0.07, viewH * 0.84, 118, '#289F84', 0);
      drawKelp(viewW * 0.11, viewH * 0.86, 86, '#39BD9D', 1.4);
      drawKelp(viewW * 0.90, viewH * 0.85, 112, '#289F84', 2.1);
      drawKelp(viewW * 0.94, viewH * 0.87, 82, '#39BD9D', 0.8);

      if (!state.calmMode) {
        state.bubbles.forEach((b) => {
          const bx = b.x * viewW + Math.sin(state.time * 1.4 + b.wobble) * 10;
          const by = b.y * viewH;
          ctx.fillStyle = 'rgba(218, 248, 255, 0.28)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      }
    }

    function drawReefHill(baseY, amp, color, offset) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, viewH);
      for (let x = 0; x <= viewW + 40; x += 40) {
        const y = baseY - Math.sin(x * 0.005 + offset) * amp - Math.cos(x * 0.011) * (amp * 0.35);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(viewW, viewH);
      ctx.closePath();
      ctx.fill();
    }

    function drawKelp(baseX, baseY, height, color, phase) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      const sway = state.calmMode ? 4 : Math.sin(state.time * 1.8 + phase) * 14;
      ctx.bezierCurveTo(
        baseX - 12 + sway * 0.4, baseY - height * 0.35,
        baseX + 14 + sway * 0.7, baseY - height * 0.7,
        baseX + sway, baseY - height
      );
      ctx.stroke();
      ctx.restore();
    }

    function drawSteppingPath() {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineWidth = state.arEnabled ? 18 : 26;
      ctx.strokeStyle = state.arEnabled ? 'rgba(180, 242, 255, 0.34)' : 'rgba(176, 242, 255, 0.24)';
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const p = getPathPoint(i / 24);
        if (i === 0) ctx.moveTo(p.x, p.y + 18);
        else ctx.lineTo(p.x, p.y + 18);
      }
      ctx.stroke();

      const count = 13;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const p = getPathPoint(t);
        const reached = state.progress >= t;
        ctx.fillStyle = reached ? '#FFE27A' : 'rgba(232, 251, 255, 0.84)';
        ctx.beginPath();
        ctx.arc(p.x, p.y + 18, reached ? 8.5 : 6.5, 0, Math.PI * 2);
        ctx.fill();
        if (reached) {
          ctx.strokeStyle = 'rgba(255, 248, 200, 0.9)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawHouse() {
      const p = getPathPoint(1);
      const x = p.x + 14;
      const y = p.y + 10;
      const scale = Math.min(1.08, Math.max(0.75, viewW / 960));

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      state.reefBubbles.forEach((b) => {
        ctx.strokeStyle = `rgba(225, 250, 255, ${b.alpha * 0.75})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(b.dx, -48 - b.dy, b.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.strokeStyle = '#F27D72';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, 22); ctx.lineTo(-56, -8);
      ctx.moveTo(-53, 6); ctx.lineTo(-68, -4);
      ctx.moveTo(48, 22); ctx.lineTo(56, -12);
      ctx.moveTo(52, 4); ctx.lineTo(66, -4);
      ctx.stroke();

      ctx.fillStyle = 'rgba(6, 30, 48, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 28, 62, 13, 0, 0, Math.PI * 2);
      ctx.fill();

      const shellGrad = ctx.createLinearGradient(0, -68, 0, 12);
      shellGrad.addColorStop(0, '#FFB5C2');
      shellGrad.addColorStop(1, '#E67A96');
      ctx.fillStyle = shellGrad;
      ctx.beginPath();
      ctx.moveTo(-52, 10);
      ctx.quadraticCurveTo(-56, -64, 0, -68);
      ctx.quadraticCurveTo(56, -64, 52, 10);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 236, 242, 0.5)';
      ctx.lineWidth = 2.4;
      [-26, -12, 0, 12, 26].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(0, 12);
        ctx.quadraticCurveTo(rx * 1.1, -28, rx * 1.5, -56);
        ctx.stroke();
      });

      ctx.fillStyle = '#5E2B48';
      ctx.beginPath();
      ctx.ellipse(0, 10, 44, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      const pearlGlow = state.completed ? 38 : 22;
      const pGrad = ctx.createRadialGradient(0, 2, 4, 0, 2, pearlGlow);
      pGrad.addColorStop(0, 'rgba(255, 248, 200, 0.95)');
      pGrad.addColorStop(1, 'rgba(255, 248, 200, 0)');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(0, 2, pearlGlow, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = state.completed ? '#FFF7C8' : '#FFFDF5';
      ctx.beginPath();
      ctx.arc(0, 3, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F79CB0';
      ctx.beginPath();
      ctx.ellipse(0, 18, 52, 12, 0, 0, Math.PI);
      ctx.fill();

      ctx.restore();
    }

    function drawFood() {
      if (state.foodEaten) return;
      const p = getPathPoint(0.5);
      const bob = Math.sin(state.time * 3.8) * 6;
      const scale = Math.min(1.05, Math.max(0.8, viewW / 940));

      ctx.save();
      ctx.translate(p.x, p.y - 4 + bob);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(182, 249, 255, 0.36)';
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.sin(state.time * 5) * 3, 0, Math.PI * 2);
      ctx.fill();

      if (state.animal === 'turtle') {
        ctx.strokeStyle = '#3BD49E';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        [-10, 0, 10].forEach((ox, i) => {
          ctx.beginPath();
          ctx.moveTo(ox, 16);
          ctx.quadraticCurveTo(ox + (i - 1) * 8, 0, ox - (i - 1) * 4, -18);
          ctx.stroke();
        });
      } else if (state.animal === 'clownfish') {
        ctx.strokeStyle = '#FF8652';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 2, 13, 0.5, Math.PI * 1.55);
        ctx.stroke();
        ctx.fillStyle = '#13293D';
        ctx.beginPath();
        ctx.arc(6, -9, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#8FE4FF';
        ctx.beginPath();
        ctx.ellipse(-2, 0, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(15, 0); ctx.lineTo(26, -9); ctx.lineTo(26, 9); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#13293D';
        ctx.beginPath();
        ctx.arc(-10, -2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawAnimal() {
      const p = getPathPoint(state.progress);
      const scale = Math.min(1.14, Math.max(0.82, viewW / 900));
      const bob = state.swimBob;
      const pitch = state.isVocalizing ? Math.sin(state.swimPhase) * 0.08 : 0;

      ctx.save();
      ctx.translate(p.x, p.y + 4);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(6, 30, 48, 0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 34, 34, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      if (state.isVocalizing && !state.completed) {
        const r = 36 + (state.time * 48) % 30;
        ctx.strokeStyle = `rgba(142, 242, 255, ${Math.max(0, 1 - (r - 36) / 30) * 0.72})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -10 - bob, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.translate(0, -10 - bob);
      ctx.rotate(pitch);

      const flap = state.isVocalizing ? Math.sin(state.swimPhase * 1.4) * 0.35 : Math.sin(state.time * 2) * 0.08;

      if (state.animal === 'turtle') {
        ctx.save();
        ctx.translate(-22, 12); ctx.rotate(0.45 + flap);
        ctx.fillStyle = '#56C693';
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.translate(10, 14); ctx.rotate(-0.35 - flap);
        ctx.fillStyle = '#6ADBA6';
        ctx.beginPath(); ctx.ellipse(0, 0, 18, 7.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#248269';
        ctx.beginPath(); ctx.ellipse(-4, 0, 32, 21, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38B391';
        ctx.beginPath(); ctx.ellipse(-4, -2, 27, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#248269';
        ctx.beginPath(); ctx.ellipse(-4, -3, 12, 8, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#7CE6B5';
        ctx.beginPath(); ctx.arc(33, -6, 15, 0, Math.PI * 2); ctx.fill();
        drawOceanFace(38, -7);
      } else if (state.animal === 'clownfish') {
        ctx.save();
        ctx.translate(-28, 0); ctx.rotate(flap * 0.7);
        ctx.fillStyle = '#FF7B3D';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-18, -15); ctx.lineTo(-18, 15); ctx.closePath(); ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#FF9259';
        ctx.beginPath(); ctx.ellipse(-2, -18, 14, 7, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-4, 16, 10, 5, 0.25 + flap * 0.4, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FF7838';
        ctx.beginPath(); ctx.ellipse(4, 0, 32, 21, 0, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(-4, -19); ctx.quadraticCurveTo(0, 0, -4, 19); ctx.stroke();
        ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(14, -17); ctx.quadraticCurveTo(17, 0, 14, 17); ctx.stroke();

        drawOceanFace(24, -3);
      } else {
        ctx.save();
        ctx.translate(-32, 2); ctx.rotate(flap * 0.55);
        ctx.fillStyle = '#47A2E3';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-18, -20, -24, -12);
        ctx.quadraticCurveTo(-14, 0, -24, 12);
        ctx.quadraticCurveTo(-16, 18, 0, 0);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#5CB8F5';
        ctx.beginPath(); ctx.ellipse(2, -2, 36, 24, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#DFF5FF';
        ctx.beginPath(); ctx.ellipse(8, 11, 26, 11, 0, 0, Math.PI); ctx.fill();

        ctx.save();
        ctx.translate(4, 10); ctx.rotate(0.35 + flap * 0.6);
        ctx.fillStyle = '#459EDB';
        ctx.beginPath(); ctx.ellipse(0, 6, 11, 6, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        if (state.isVocalizing) {
          ctx.fillStyle = 'rgba(218, 250, 255, 0.85)';
          ctx.beginPath(); ctx.arc(8, -32, 4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(15, -40, 3, 0, Math.PI * 2); ctx.fill();
        }

        drawOceanFace(24, -4);
      }

      ctx.restore();
    }

    function drawOceanFace(cx, cy) {
      ctx.fillStyle = 'rgba(255, 160, 174, 0.52)';
      ctx.beginPath(); ctx.ellipse(cx - 2, cy + 7, 5, 3, 0, 0, Math.PI * 2); ctx.fill();

      if (state.isBlinking) {
        ctx.strokeStyle = '#13293D';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx - 3, cy - 1); ctx.lineTo(cx + 4, cy - 1); ctx.stroke();
      } else {
        ctx.fillStyle = '#13293D';
        ctx.beginPath(); ctx.arc(cx + 1, cy - 1, 3.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(cx + 2.3, cy - 2.3, 1.4, 0, Math.PI * 2); ctx.fill();
      }

      if (state.isVocalizing) {
        ctx.fillStyle = '#E56B7A';
        ctx.beginPath(); ctx.arc(cx + 5, cy + 8, 3.6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = '#13293D';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + 8);
        ctx.quadraticCurveTo(cx + 5, cy + 12, cx + 9, cy + 8);
        ctx.stroke();
      }
    }

    function drawParticles(dt) {
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 150 * dt;
        pt.life -= dt * 1.1;
        if (pt.life <= 0) {
          state.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // =========================================================================
    // 10. ลูปอัปเดตหลัก (60 FPS)
    // =========================================================================
    let lastTs = performance.now();

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      state.time += dt;

      state.bubbles.forEach((b) => {
        b.y -= (b.spd * dt) / Math.max(400, viewH);
        if (b.y < -0.05) {
          b.y = 1.04;
          b.x = Math.random();
        }
      });

      if (Math.random() < dt * 2.4) {
        state.reefBubbles.push({ dx: (Math.random() - 0.5) * 28, dy: 0, r: 3 + Math.random() * 4, alpha: 0.9 });
      }
      for (let i = state.reefBubbles.length - 1; i >= 0; i--) {
        const b = state.reefBubbles[i];
        b.dy += dt * 36;
        b.dx += Math.sin(state.time * 4 + i) * dt * 12;
        b.alpha -= dt * 0.42;
        if (b.alpha <= 0) state.reefBubbles.splice(i, 1);
      }

      state.blinkTimer -= dt;
      if (state.blinkTimer <= 0) {
        state.isBlinking = !state.isBlinking;
        state.blinkTimer = state.isBlinking ? 0.14 : 2.2 + Math.random() * 2.5;
      }

      const micVol = readMicVolume();
      state.volume = state.isHoldingWalk ? Math.max(micVol, state.threshold + 35) : micVol;

      const gameUi = $('game-ui');
      const isGameActive = Boolean(currentUser) && gameUi && !gameUi.classList.contains('hidden');
      const aboveThreshold = state.volume >= state.threshold;
      state.isVocalizing = isGameActive && !state.completed && (state.isHoldingWalk || (state.isListening && aboveThreshold));

      if (state.isVocalizing) {
        state.progress = Math.min(1, state.progress + dt / state.targetDuration);
        state.continuousSec += dt;
        state.swimPhase += dt * 12;
        state.swimBob = Math.sin(state.swimPhase) * 10;

        const currentStep = Math.floor(state.progress * 12);
        if (currentStep > lastMilestoneStep && currentStep < 12) {
          lastMilestoneStep = currentStep;
          SoundFX.stepPearl(currentStep);
        }

        if (!state.foodEaten && state.progress >= 0.5) {
          state.foodEaten = true;
          const fp = getPathPoint(0.5);
          spawnBurst(fp.x, fp.y, ['#8BF2FF', '#FFE27A', '#FF8E6E'], 22);
          SoundFX.eatFood();
          syncHUD();
        }

        if (!state.completed && state.progress >= 1) {
          state.completed = true;
          state.isVocalizing = false;
          const hp = getPathPoint(1);
          spawnBurst(hp.x, hp.y - 24, ['#FFE27A', '#7CE6B5', '#FF9EB5', '#8BF2FF'], 36);
          SoundFX.victoryFanfare();
          recordCompletion();
          const an = CURRICULUM.animals[state.animal];
          if ($('celeb-title')) $('celeb-title').textContent = `เก่งมากเลย ${currentUser?.name || ''}!`;
          if ($('celeb-desc')) $('celeb-desc').textContent = `พา${an.name}กิน${an.foodName}และกลับบ้านหอยมุกสำเร็จแล้ว (+1 ดาว)`;
          if ($('celebration-banner')) $('celebration-banner').classList.add('show');
        }
      } else {
        state.swimBob *= Math.max(0, 1 - dt * 8);
      }

      if (isGameActive) {
        if ($('meter-fill')) $('meter-fill').style.width = `${Math.min(100, state.volume * 1.8)}%`;
        if ($('sustain-timer')) $('sustain-timer').textContent = `${state.continuousSec.toFixed(1)} วิ`;
        const stEl = $('voice-status');
        if (stEl) {
          if (state.completed) {
            stEl.textContent = 'ถึงบ้านหอยมุกแล้ว!';
            stEl.classList.add('active');
          } else if (state.isVocalizing) {
            stEl.textContent = 'กำลังว่ายไปข้างหน้า...';
            stEl.classList.add('active');
          } else if (state.isListening) {
            stEl.textContent = 'หยุดนิ่ง (เปล่งเสียงเพื่อว่าย)';
            stEl.classList.remove('active');
          } else {
            stEl.textContent = 'รอเริ่มเปล่งเสียง';
            stEl.classList.remove('active');
          }
        }
      }

      if (ctx) {
        ctx.clearRect(0, 0, viewW, viewH);
        drawBackground();
        drawSteppingPath();
        drawHouse();
        drawFood();
        drawAnimal();
        drawParticles(dt);
      }

      requestAnimationFrame(tick);
    }

    // =========================================================================
    // 11. ผูกเหตุการณ์ปุ่มทั้งหมด
    // =========================================================================
    function bindEvents() {
      window.addEventListener('resize', resizeCanvas);

      on('tab-student', 'click', () => {
        SoundFX.bubblePop(460);
        if ($('tab-student')) $('tab-student').classList.add('active');
        if ($('tab-teacher')) $('tab-teacher').classList.remove('active');
        if ($('panel-student')) $('panel-student').style.display = 'block';
        if ($('panel-teacher')) $('panel-teacher').style.display = 'none';
        if ($('teacher-err-msg')) $('teacher-err-msg').textContent = '';
      });

      on('tab-teacher', 'click', () => {
        SoundFX.bubblePop(460);
        if ($('tab-teacher')) $('tab-teacher').classList.add('active');
        if ($('tab-student')) $('tab-student').classList.remove('active');
        if ($('panel-teacher')) $('panel-teacher').style.display = 'block';
        if ($('panel-student')) $('panel-student').style.display = 'none';
        if ($('student-err-msg')) $('student-err-msg').textContent = '';
        if ($('input-teacher-pin')) $('input-teacher-pin').focus();
      });

      on('input-student-name', 'input', () => {
        if ($('input-student-name')) $('input-student-name').classList.remove('err');
        if ($('student-err-msg')) $('student-err-msg').textContent = '';
      });

      on('btn-to-character', 'click', () => {
        const nameVal = $('input-student-name') ? $('input-student-name').value : '';
        const classVal = $('input-student-class') ? $('input-student-class').value : '';
        proceedToCharacterSelect(nameVal, classVal);
      });

      on('input-student-name', 'keydown', (e) => {
        if (e.key === 'Enter' && $('btn-to-character')) $('btn-to-character').click();
      });

      document.querySelectorAll('#character-grid .char-select-card').forEach((card) => {
        card.addEventListener('click', () => {
          document.querySelectorAll('#character-grid .char-select-card').forEach((c) => c.classList.remove('selected'));
          card.classList.add('selected');
          selectedCharAnimal = normalizeAnimal(card.dataset.animal);
          SoundFX.animalPreview(selectedCharAnimal);
          speakText(CURRICULUM.animals[selectedCharAnimal].greeting, 'th-TH', 0.92);
        });
      });

      on('btn-back-login', 'click', () => {
        SoundFX.bubblePop(420);
        if ($('character-screen')) $('character-screen').classList.add('hidden');
        if ($('login-screen')) $('login-screen').classList.remove('hidden');
      });

      on('btn-start-adventure', 'click', completeLoginAndStart);

      on('btn-teacher-login', 'click', () => {
        SoundFX.bubblePop(480);
        const pinInput = $('input-teacher-pin');
        const errEl = $('teacher-err-msg');
        const pin = pinInput ? pinInput.value.trim() : '';
        if (pin !== getPin()) {
          if (errEl) errEl.textContent = 'รหัสผ่านไม่ถูกต้อง (ค่าเริ่มต้นคือ 1234)';
          showToast('รหัสผ่านไม่ถูกต้อง (ค่าเริ่มต้นคือ 1234)');
          return;
        }
        if (errEl) errEl.textContent = '';
        if (pinInput) pinInput.value = '';
        openTeacherDashboard();
      });

      on('input-teacher-pin', 'keydown', (e) => {
        if (e.key === 'Enter' && $('btn-teacher-login')) $('btn-teacher-login').click();
      });

      on('btn-prev', 'click', () => stepLetter(-1));
      on('btn-next', 'click', () => stepLetter(1));
      on('btn-speak', 'click', speakCurrent);
      on('letter-box', 'click', speakCurrent);
      on('btn-mic-toggle', 'click', toggleMic);
      on('btn-ar-toggle', 'click', toggleAR);
      on('btn-reset', 'click', () => {
        SoundFX.bubblePop(440);
        resetMission();
      });

      const holdBtn = $('btn-hold-walk');
      if (holdBtn) {
        const startHold = (e) => {
          e.preventDefault();
          state.isHoldingWalk = true;
          holdBtn.classList.add('holding');
        };
        const endHold = () => {
          state.isHoldingWalk = false;
          holdBtn.classList.remove('holding');
        };
        holdBtn.addEventListener('pointerdown', startHold);
        holdBtn.addEventListener('pointerup', endHold);
        holdBtn.addEventListener('pointerleave', endHold);
        holdBtn.addEventListener('pointercancel', endHold);
      }

      on('btn-replay-same', 'click', () => {
        SoundFX.bubblePop(460);
        resetMission();
      });
      on('btn-next-mission', 'click', () => stepLetter(1));

      on('btn-change-char', 'click', () => {
        if (!currentUser) return;
        stopMic();
        pendingStudent = {
          name: currentUser.name,
          classroom: currentUser.classroom,
          animal: state.animal
        };
        selectedCharAnimal = state.animal;
        SoundFX.bubblePop(480);
        if ($('char-welcome-title')) {
          $('char-welcome-title').textContent = `สวัสดี ${currentUser.name}! เลือกเพื่อนสัตว์ทะเลคู่ใจ`;
        }
        document.querySelectorAll('#character-grid .char-select-card').forEach((card) => {
          card.classList.toggle('selected', card.dataset.animal === selectedCharAnimal);
        });
        if ($('game-ui')) $('game-ui').classList.add('hidden');
        if ($('celebration-banner')) $('celebration-banner').classList.remove('show');
        if ($('character-screen')) $('character-screen').classList.remove('hidden');
      });

      const goToLogin = () => {
        SoundFX.bubblePop(420);
        stopMic();
        stopCamera();
        if ($('settings-modal')) $('settings-modal').classList.remove('open');
        if ($('game-ui')) $('game-ui').classList.add('hidden');
        if ($('character-screen')) $('character-screen').classList.add('hidden');
        if ($('celebration-banner')) $('celebration-banner').classList.remove('show');
        if ($('login-screen')) $('login-screen').classList.remove('hidden');
        renderSavedProfiles();
      };
      on('btn-switch-user', 'click', goToLogin);
      on('btn-logout', 'click', goToLogin);

      on('btn-settings', 'click', () => {
        SoundFX.bubblePop(480);
        syncSettingsUI();
        if ($('settings-modal')) $('settings-modal').classList.add('open');
      });
      on('btn-close-settings', 'click', () => {
        if ($('settings-modal')) $('settings-modal').classList.remove('open');
      });
      on('settings-modal', 'click', (e) => {
        if (e.target.id === 'settings-modal') $('settings-modal').classList.remove('open');
      });

      document.querySelectorAll('#animal-choices .chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.animal = normalizeAnimal(chip.dataset.animal);
          SoundFX.animalPreview(state.animal);
          if (currentUser) {
            const db = loadDB();
            if (db[currentUser.id]) {
              db[currentUser.id].animal = state.animal;
              saveDB(db);
            }
          }
          syncHUD();
          syncSettingsUI();
        });
      });

      document.querySelectorAll('#category-choices .chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          SoundFX.bubblePop(500);
          state.category = chip.dataset.cat;
          state.index = 0;
          resetMission();
          syncSettingsUI();
        });
      });

      on('range-threshold', 'input', (e) => {
        state.threshold = Number(e.target.value);
        syncSettingsUI();
        syncHUD();
      });

      on('range-duration', 'input', (e) => {
        state.targetDuration = Number(e.target.value);
        syncSettingsUI();
      });

      on('chk-sfx', 'change', (e) => { state.sfxEnabled = e.target.checked; });
      on('chk-calm', 'change', (e) => { state.calmMode = e.target.checked; });
      on('chk-auto-speak', 'change', (e) => { state.autoSpeak = e.target.checked; });
      on('chk-rear-cam', 'change', (e) => {
        state.rearCamera = e.target.checked;
        if (state.arEnabled) { stopCamera(); toggleAR(); }
      });

      on('btn-open-report', 'click', () => {
        if ($('settings-modal')) $('settings-modal').classList.remove('open');
        openTeacherDashboard();
      });
      on('btn-close-teacher', 'click', () => {
        if ($('teacher-modal')) $('teacher-modal').classList.remove('open');
      });
      on('teacher-modal', 'click', (e) => {
        if (e.target.id === 'teacher-modal') $('teacher-modal').classList.remove('open');
      });
      on('btn-export-csv', 'click', exportCSV);
      on('btn-change-pin', 'click', () => {
        const next = prompt('ตั้งรหัสผ่านครูใหม่ (ตัวเลข 4-6 หลัก):');
        if (next && next.trim().length >= 4) {
          try { localStorage.setItem(PIN_KEY, next.trim()); } catch (_) {}
          showToast('เปลี่ยนรหัสผ่านครูเรียบร้อยแล้ว');
        }
      });
    }

    try {
      bindEvents();
      window.__APP_READY__ = true;
      if ($('js-error-box')) $('js-error-box').classList.add('hidden');
      resizeCanvas();
      renderSavedProfiles();
      syncHUD();
      initIntroMedia();
      requestAnimationFrame(tick);
    } catch (err) {
      const box = $('js-error-box');
      if (box) {
        box.textContent = 'เกิดข้อผิดพลาดใน app.js: ' + (err && err.message ? err.message : String(err));
        box.classList.remove('hidden');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
  } else {
    startApp();
  }
})();
