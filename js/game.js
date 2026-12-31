/**
 * 魔法果园算数屋 · 核心游戏与儿童具身教学交互引擎
 *
 * 两阶段“玩中学”闭环（专为 4-6 岁设计）：
 * 1. 动手参与故事（Phase: act）
 *    - 加法：亲手点击果树上的果子，摘进篮子（体验“合起来变多”）
 *    - 减法：亲手点击果盘里的果子，喂小伙伴吃掉（体验“拿走变少”）
 * 2. 一一对应点数 + 认数字答题（Phase: solve）
 *    - 点击水果逐个报数并贴上 1, 2, 3… 编号泡泡
 *    - 选出对应的大号 3D 数字积木（答错自动浮现小圆点防挫败提示）
 */

import { FRUITS, BUDDIES, STICKERS } from './illustrations.js';
import { audio } from './audio.js';

const STORAGE_KEY = 'magic_orchard_math_v1';
const PRAISE_PHRASES = [
  '哇！答对啦，你真棒！',
  '太厉害啦，小小数学家！',
  '好聪明呀，给你一颗大星星！',
  '耶！完全正确，继续加油！',
  '真棒真棒，小伙伴给你鼓掌！'
];

const GREETINGS = [
  '你好呀！选一个游戏一起玩吧！',
  '今天想摘红苹果还是喂我吃大草莓呀？',
  '点一点水果，我陪你一起数数哦！',
  '加油小宝贝，集星星解锁更多伙伴！'
];

// ================= 彩带庆祝粒子系统 =================
class ConfettiSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this._resize();
    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 68) {
    const colors = ['#FF5C77', '#FFD147', '#59C86B', '#4DA6FF', '#9D6BFF', '#FF914D'];
    const cx = this.canvas.width * 0.5;
    const cy = this.canvas.height * 0.36;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 140,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 7 + Math.random() * 8,
        color: colors[i % colors.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
        life: 1
      });
    }

    if (!this.rafId) {
      this._loop();
    }
  }

  _loop() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= 0.014;

      if (p.life <= 0 || p.y > this.canvas.height + 30) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this._loop());
    } else {
      this.rafId = null;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// ================= 主游戏控制器 =================
class MagicOrchardGame {
  constructor() {
    this.state = this._loadState();
    this.view = 'home'; // home | play | explore
    this.mode = 'add';  // add | sub | mix
    this.question = null;
    this.lastQuestionSig = '';

    // 每道题的两阶段交互状态
    this.phase = 'act'; // act (摘果子/喂小熊) | solve (点数并选答案)
    this.pickedCount = 0;       // 加法已摘进篮子的数量 (0..b)
    this.eatenIndices = new Set(); // 减法已被孩子点选喂掉的水果索引
    this.countedIds = new Map();   // solve 阶段：fruitIndex -> countNumber
    this.wrongAttempts = 0;
    this.isLocked = false;
    this.isAutoRunning = false;
    this.roundStars = 0;
    this.pendingTimers = [];

    // 自由数数乐园状态
    this.exploreCount = 3;
    this.exploreFruitIndex = 0;

    this._cacheDom();
    this.confetti = new ConfettiSystem(this.dom.confettiCanvas);
    this._bindEvents();
    this._initHomePreviews();
    this._syncTopBar();
    this._renderHomeBuddy('idle');
  }

  _loadState() {
    const fallback = {
      stars: 0,
      selectedBuddyId: 'bear',
      maxNumber: 10,
      tenFrameMode: false,
      soundEnabled: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return { ...fallback, ...parsed };
    } catch (_) {
      return fallback;
    }
  }

  _saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  _getCurrentBuddy() {
    return BUDDIES.find((b) => b.id === this.state.selectedBuddyId) || BUDDIES[0];
  }

  _schedule(fn, delay) {
    const id = window.setTimeout(() => {
      this.pendingTimers = this.pendingTimers.filter((t) => t !== id);
      fn();
    }, delay);
    this.pendingTimers.push(id);
    return id;
  }

  _clearTimers() {
    this.pendingTimers.forEach((id) => window.clearTimeout(id));
    this.pendingTimers = [];
    this.isAutoRunning = false;
  }

  _cacheDom() {
    const $ = (id) => document.getElementById(id);
    this.dom = {
      confettiCanvas: $('confetti-canvas'),
      btnHome: $('btn-home'),
      btnStars: $('btn-stars'),
      starCount: $('star-count'),
      diff5: $('diff-5'),
      diff10: $('diff-10'),
      btnTenFrame: $('btn-tenframe'),
      tenFrameLabel: $('tenframe-label'),
      btnSound: $('btn-sound'),
      soundIcon: $('sound-icon'),

      // Views
      viewHome: $('view-home'),
      viewPlay: $('view-play'),
      viewExplore: $('view-explore'),

      // Home
      homeBuddy: $('home-buddy'),
      homeBuddyArt: $('home-buddy-art'),
      homeSpeech: $('home-speech'),
      previewAdd: $('preview-add'),
      previewSub: $('preview-sub'),
      previewMix: $('preview-mix'),
      previewExplore: $('preview-explore'),

      // Play
      progressDots: $('progress-dots'),
      playBuddyArt: $('play-buddy-art'),
      playSpeech: $('play-speech'),
      btnReplayVoice: $('btn-replay-voice'),
      btnAutoCount: $('btn-auto-count'),
      arenaHint: $('arena-hint'),
      fruitStageContent: $('fruit-stage-content'),
      eqA: $('eq-a'),
      eqOp: $('eq-op'),
      eqB: $('eq-b'),
      eqAnswer: $('eq-answer'),
      actionBanner: $('action-banner'),
      actionBannerText: $('action-banner-text'),
      actionSlots: $('action-slots'),
      answerTray: $('answer-tray'),

      // Explore
      exploreBuddyArt: $('explore-buddy-art'),
      exploreSpeech: $('explore-speech'),
      exploreMinus: $('explore-minus'),
      explorePlus: $('explore-plus'),
      exploreNumber: $('explore-number'),
      exploreUnit: $('explore-unit'),
      exploreTenFrame: $('explore-tenframe'),
      exploreFruitPicker: $('explore-fruit-picker'),

      // Modals
      modalCollection: $('modal-collection'),
      btnCloseCollection: $('btn-close-collection'),
      buddyCollectionGrid: $('buddy-collection-grid'),
      stickerCollectionGrid: $('sticker-collection-grid'),

      modalUnlock: $('modal-unlock'),
      unlockVisual: $('unlock-visual'),
      unlockTitle: $('unlock-title'),
      unlockDesc: $('unlock-desc'),
      btnUnlockOk: $('btn-unlock-ok')
    };
  }

  _initHomePreviews() {
    this.dom.previewAdd.innerHTML = FRUITS[0].svg;
    this.dom.previewSub.innerHTML = FRUITS[1].svg;
    this.dom.previewMix.innerHTML = FRUITS[2].svg;
    this.dom.previewExplore.innerHTML = FRUITS[3].svg;
  }

  _bindEvents() {
    document.addEventListener('pointerdown', () => audio.unlock(), { once: true });

    this.dom.btnHome.addEventListener('click', () => {
      audio.playClick();
      this.goHome();
    });

    this.dom.btnSound.addEventListener('click', () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      audio.setSound(this.state.soundEnabled);
      if (this.state.soundEnabled) {
        audio.playClick();
        audio.speak('声音打开啦！');
      }
      this._saveState();
      this._syncTopBar();
    });

    [this.dom.diff5, this.dom.diff10].forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMax = Number(btn.dataset.max);
        if (this.state.maxNumber === nextMax) return;
        audio.playClick();
        this.state.maxNumber = nextMax;
        this._saveState();
        this._syncTopBar();
        audio.speak(nextMax === 5 ? '切换到五以内小花朵模式啦' : '切换到十以内大太阳模式啦');
        if (this.view === 'play') {
          this._nextQuestion();
        }
      });
    });

    this.dom.btnTenFrame.addEventListener('click', () => {
      audio.playClick();
      this.state.tenFrameMode = !this.state.tenFrameMode;
      this._saveState();
      this._syncTopBar();
      if (this.view === 'play' && this.question) {
        this._renderStageFruits({ animatePop: false });
      }
    });

    this.dom.homeBuddy.addEventListener('click', () => {
      audio.playCountPop(3);
      const line = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
      this.dom.homeSpeech.textContent = line;
      this._renderHomeBuddy('happy');
      audio.speak(line);
      this._schedule(() => this._renderHomeBuddy('idle'), 1400);
    });

    document.querySelectorAll('.mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        audio.playClick();
        const mode = card.dataset.mode;
        if (mode === 'explore') {
          this.startExplore();
        } else {
          this.startPlay(mode);
        }
      });
    });

    // 再听一遍当前阶段指引
    this.dom.btnReplayVoice.addEventListener('click', () => {
      audio.playClick();
      if (this.question) {
        this._speakCurrentPrompt();
      }
    });

    // 帮我数 / 帮我演示
    this.dom.btnAutoCount.addEventListener('click', () => {
      audio.playClick();
      if (this.phase === 'act') {
        this._autoFinishAction();
      } else {
        this._runAutoCount();
      }
    });

    this.dom.playBuddyArt.addEventListener('click', () => {
      audio.playCountPop(5);
      const buddy = this._getCurrentBuddy();
      const msg =
        this.phase === 'act' && this.question?.op === 'sub'
          ? `啊呜~ ${buddy.name}肚子饿啦，快点果子喂我吧！`
          : `${buddy.name}陪你一起玩算数！`;
      this.dom.playSpeech.textContent = msg;
      audio.speak(msg);
    });

    this.dom.eqA.addEventListener('click', () => this._highlightEquationPart('a'));
    this.dom.eqB.addEventListener('click', () => this._highlightEquationPart('b'));

    this.dom.explorePlus.addEventListener('click', () => this._changeExploreCount(1));
    this.dom.exploreMinus.addEventListener('click', () => this._changeExploreCount(-1));

    this.dom.btnStars.addEventListener('click', () => {
      audio.playClick();
      this._openCollectionModal();
    });
    this.dom.btnCloseCollection.addEventListener('click', () => {
      audio.playClick();
      this.dom.modalCollection.classList.add('hidden');
    });
    this.dom.modalCollection.addEventListener('click', (e) => {
      if (e.target === this.dom.modalCollection) {
        this.dom.modalCollection.classList.add('hidden');
      }
    });

    this.dom.btnUnlockOk.addEventListener('click', () => {
      audio.playClick();
      this.dom.modalUnlock.classList.add('hidden');
      if (this.view === 'play') {
        this._nextQuestion();
      }
    });
  }

  _syncTopBar() {
    audio.setSound(this.state.soundEnabled);
    this.dom.starCount.textContent = String(this.state.stars);
    this.dom.btnHome.classList.toggle('hidden', this.view === 'home');
    this.dom.btnTenFrame.classList.toggle('hidden', this.view !== 'play');
    this.dom.btnTenFrame.classList.toggle('active', this.state.tenFrameMode);
    this.dom.tenFrameLabel.textContent = this.state.tenFrameMode ? '果篮视图' : '十格盘';

    this.dom.diff5.classList.toggle('active', this.state.maxNumber === 5);
    this.dom.diff10.classList.toggle('active', this.state.maxNumber === 10);

    this.dom.soundIcon.textContent = this.state.soundEnabled ? '🔊' : '🔇';
    this.dom.btnSound.classList.toggle('muted', !this.state.soundEnabled);
  }

  _renderHomeBuddy(mood = 'idle') {
    this.dom.homeBuddyArt.innerHTML = this._getCurrentBuddy().render(mood);
  }

  _renderPlayBuddy(mood = 'idle') {
    this.dom.playBuddyArt.innerHTML = this._getCurrentBuddy().render(mood);
  }

  _renderProgressDots() {
    let html = '';
    for (let i = 0; i < 5; i++) {
      html += `<span class="prog-star ${i < this.roundStars ? 'earned' : ''}">⭐</span>`;
    }
    this.dom.progressDots.innerHTML = html;
  }

  // ================= 视图切换 =================
  goHome() {
    this._clearTimers();
    audio.stopSpeech();
    this.view = 'home';
    this.dom.viewHome.classList.remove('hidden');
    this.dom.viewPlay.classList.add('hidden');
    this.dom.viewExplore.classList.add('hidden');
    this._renderHomeBuddy('idle');
    this._syncTopBar();
  }

  startPlay(mode) {
    this._clearTimers();
    this.view = 'play';
    this.mode = mode;
    this.roundStars = 0;
    this.dom.viewHome.classList.add('hidden');
    this.dom.viewExplore.classList.add('hidden');
    this.dom.viewPlay.classList.remove('hidden');
    this._syncTopBar();
    this._renderProgressDots();
    this._nextQuestion();
  }

  startExplore() {
    this._clearTimers();
    this.view = 'explore';
    this.dom.viewHome.classList.add('hidden');
    this.dom.viewPlay.classList.add('hidden');
    this.dom.viewExplore.classList.remove('hidden');
    this._syncTopBar();
    this._renderExplorePicker();
    this._renderExploreStage('idle');
    const fruit = FRUITS[this.exploreFruitIndex];
    audio.speak(`欢迎来到数数乐园！现在盘子里有 ${this.exploreCount} ${fruit.unit}${fruit.name}。`);
  }

  // ================= 出题与两阶段玩法 =================
  _generateQuestion() {
    const maxN = this.state.maxNumber;
    let op = this.mode;
    if (op === 'mix') {
      op = Math.random() < 0.5 ? 'add' : 'sub';
    }

    let a, b, answer, sig;
    let guard = 0;
    do {
      guard++;
      if (op === 'add') {
        answer = 2 + Math.floor(Math.random() * (maxN - 1));
        a = 1 + Math.floor(Math.random() * (answer - 1));
        b = answer - a;
      } else {
        a = 2 + Math.floor(Math.random() * (maxN - 1));
        const allowZero = Math.random() < 0.14;
        b = allowZero ? a : 1 + Math.floor(Math.random() * (a - 1));
        answer = a - b;
      }
      sig = `${op}:${a}:${b}`;
    } while (sig === this.lastQuestionSig && guard < 15);

    this.lastQuestionSig = sig;
    const fruit = FRUITS[Math.floor(Math.random() * FRUITS.length)];
    return { op, a, b, answer, fruit };
  }

  _nextQuestion() {
    this._clearTimers();
    this.isLocked = false;
    this.isAutoRunning = false;
    this.wrongAttempts = 0;
    this.phase = 'act';
    this.pickedCount = 0;
    this.eatenIndices.clear();
    this.countedIds.clear();
    this.dom.btnAutoCount.classList.remove('pulse-hint');

    const q = this._generateQuestion();
    this.question = q;

    // 更新算式栏
    this.dom.eqA.textContent = String(q.a);
    this.dom.eqOp.textContent = q.op === 'add' ? '+' : '−';
    this.dom.eqB.textContent = String(q.b);
    this.dom.eqAnswer.textContent = '?';
    this.dom.eqAnswer.classList.remove('solved');

    // Phase 1: 动手摘果子 / 喂小熊
    this.dom.answerTray.classList.add('hidden');
    this.dom.answerTray.classList.remove('reveal-pop');
    this.dom.actionBanner.classList.remove('hidden');

    const buddy = this._getCurrentBuddy();
    if (q.op === 'add') {
      this.dom.arenaHint.textContent = `👆 点一点右边树上的 ${q.b} ${q.fruit.unit}${q.fruit.name}，摘进篮子！`;
      this.dom.playSpeech.textContent = `篮子里有 ${q.a} ${q.fruit.unit}，快摘 ${q.b} ${q.fruit.unit} 进来吧！`;
      this._renderPlayBuddy('idle');
    } else {
      this.dom.arenaHint.textContent = `👆 点一点盘子里的 ${q.b} ${q.fruit.unit}${q.fruit.name}，喂给${buddy.name}吃！`;
      this.dom.playSpeech.textContent = `盘子里有 ${q.a} ${q.fruit.unit}，点 ${q.b} ${q.fruit.unit} 喂我吃吧！`;
      this._renderPlayBuddy('eating');
    }

    this._renderActionBanner();
    this._renderStageFruits({ animatePop: true });
    this._speakCurrentPrompt();
  }

  _speakCurrentPrompt() {
    const q = this.question;
    if (!q) return;
    const buddy = this._getCurrentBuddy();

    if (this.phase === 'act') {
      if (q.op === 'add') {
        const left = q.b - this.pickedCount;
        audio.speak(
          this.pickedCount === 0
            ? `篮子里有${q.a}${q.fruit.unit}${q.fruit.name}，点一点树上的${q.b}${q.fruit.unit}，摘进篮子吧！`
            : `还要再摘${left}${q.fruit.unit}${q.fruit.name}进篮子哦！`
        );
      } else {
        const left = q.b - this.eatenIndices.size;
        audio.speak(
          this.eatenIndices.size === 0
            ? `盘子里有${q.a}${q.fruit.unit}${q.fruit.name}，点${q.b}${q.fruit.unit}喂${buddy.name}吃吧！`
            : `还要再点${left}${q.fruit.unit}喂${buddy.name}吃哦！`
        );
      }
    } else {
      if (q.op === 'add') {
        audio.speak(`都摘进来啦！原来${q.a}${q.fruit.unit}，又摘来${q.b}${q.fruit.unit}，点一点数数一共有几${q.fruit.unit}呀？`);
      } else if (q.answer === 0) {
        audio.speak(`哇，全都吃光光啦！一个也没有，是数字几呢？`);
      } else {
        audio.speak(`${buddy.name}吃掉${q.b}${q.fruit.unit}啦，点一点剩下的，数数还剩几${q.fruit.unit}呢？`);
      }
    }
  }

  _renderActionBanner() {
    const q = this.question;
    if (!q) return;
    const buddy = this._getCurrentBuddy();
    const doneCount = q.op === 'add' ? this.pickedCount : this.eatenIndices.size;

    this.dom.actionBannerText.textContent =
      q.op === 'add'
        ? `🌿 摘 ${q.b} ${q.fruit.unit}进篮子：`
        : `🐻 喂${buddy.name}吃 ${q.b} ${q.fruit.unit}：`;

    this.dom.actionSlots.innerHTML = '';
    for (let i = 0; i < q.b; i++) {
      const slot = document.createElement('div');
      slot.className = `action-slot${i < doneCount ? ' done' : ''}`;
      slot.innerHTML = q.fruit.svg;
      this.dom.actionSlots.appendChild(slot);
    }
  }

  /**
   * 完成 Phase 1 动手操作，丝滑切换到 Phase 2 点数选答案！
   */
  _enterSolvePhase() {
    const q = this.question;
    if (!q || this.phase === 'solve') return;
    this.phase = 'solve';
    this.countedIds.clear();

    this.dom.actionBanner.classList.add('hidden');
    this.dom.answerTray.classList.remove('hidden');
    this.dom.answerTray.classList.add('reveal-pop');

    this._renderPlayBuddy('idle');
    this._renderAnswerOptions(q.answer, false);
    this._renderStageFruits({ animatePop: false });

    const buddy = this._getCurrentBuddy();
    if (q.op === 'add') {
      this.dom.arenaHint.textContent = '✨ 点一点水果数一数，再选下面的数字！';
      this.dom.playSpeech.textContent = `都摘进来啦！点一点数数一共有几${q.fruit.unit}呀？`;
    } else if (q.answer === 0) {
      this.dom.arenaHint.textContent = '✨ 全都吃光啦，一个也没有是数字几呢？';
      this.dom.playSpeech.textContent = `${buddy.name}全都吃光啦！还剩几${q.fruit.unit}呢？`;
    } else {
      this.dom.arenaHint.textContent = '✨ 点一点剩下的水果数一数，再选下面的数字！';
      this.dom.playSpeech.textContent = `吃饱啦！数一数盘子里还剩几${q.fruit.unit}吧！`;
    }

    this._schedule(() => this._speakCurrentPrompt(), 320);
  }

  // ================= 渲染舞台（果篮 / 十格盘 双视图同步） =================
  _renderStageFruits({ animatePop = false } = {}) {
    const q = this.question;
    if (!q) return;
    const container = this.dom.fruitStageContent;
    container.innerHTML = '';

    if (this.state.tenFrameMode) {
      this._renderTenFrameStage(q, animatePop);
      return;
    }

    if (q.op === 'add') {
      // 左边：已有的篮子（原来 a 个 + 已摘进来的 pickedCount 个）
      const basketA = document.createElement('div');
      basketA.className = `fruit-basket group-a${this.pickedCount > 0 ? ' has-picked' : ''}`;
      basketA.id = 'basket-a';

      for (let i = 0; i < q.a; i++) {
        const showGuide = this.phase === 'solve' && this.countedIds.size === 0 && i === 0;
        const node = this._createFruitNode({
          index: i,
          fruit: q.fruit,
          role: 'basket-a',
          delayMs: animatePop ? i * 55 : 0,
          showFinger: showGuide
        });
        basketA.appendChild(node);
      }

      for (let k = 0; k < this.pickedCount; k++) {
        const idx = q.a + k;
        const node = this._createFruitNode({
          index: idx,
          fruit: q.fruit,
          role: 'picked-b',
          delayMs: 0,
          showFinger: false
        });
        node.classList.add('from-b');
        basketA.appendChild(node);
      }

      container.appendChild(basketA);

      // 右边：还没摘完时显示待摘果树云朵
      const remainingToPick = q.b - this.pickedCount;
      if (remainingToPick > 0) {
        const plusBadge = document.createElement('div');
        plusBadge.className = 'basket-plus-badge';
        plusBadge.textContent = '+';

        const treeCloud = document.createElement('div');
        treeCloud.className = 'fruit-tree-cloud';
        treeCloud.id = 'basket-b';

        for (let j = 0; j < remainingToPick; j++) {
          const idx = q.a + this.pickedCount + j;
          const node = this._createFruitNode({
            index: idx,
            fruit: q.fruit,
            role: 'tree-pick',
            delayMs: animatePop ? 260 + j * 70 : 0,
            showFinger: j === 0
          });
          node.classList.add('action-ready');
          treeCloud.appendChild(node);
        }

        container.append(plusBadge, treeCloud);
      }
    } else {
      // 减法果盘：全部 a 个水果，已被吃掉的变成虚线果印
      const basketSub = document.createElement('div');
      basketSub.className = 'fruit-basket group-sub';
      basketSub.id = 'basket-sub';

      // 找到当前最右侧还没被吃掉的水果，挂上小手指引导
      let fingerIndex = -1;
      if (this.phase === 'act') {
        for (let i = q.a - 1; i >= 0; i--) {
          if (!this.eatenIndices.has(i)) {
            fingerIndex = i;
            break;
          }
        }
      } else if (this.phase === 'solve' && this.countedIds.size === 0) {
        for (let i = 0; i < q.a; i++) {
          if (!this.eatenIndices.has(i)) {
            fingerIndex = i;
            break;
          }
        }
      }

      for (let i = 0; i < q.a; i++) {
        const isEaten = this.eatenIndices.has(i);
        const node = this._createFruitNode({
          index: i,
          fruit: q.fruit,
          role: isEaten ? 'eaten' : this.phase === 'act' ? 'feedable' : 'countable',
          delayMs: animatePop ? i * 50 : 0,
          showFinger: i === fingerIndex
        });
        if (!isEaten && this.phase === 'act') {
          node.classList.add('action-ready');
        }
        basketSub.appendChild(node);
      }

      container.appendChild(basketSub);
    }
  }

  _renderTenFrameStage(q, animatePop) {
    const frame = document.createElement('div');
    frame.className = 'ten-frame';

    if (q.op === 'add') {
      const inFrame = q.a + this.pickedCount;
      for (let i = 0; i < 10; i++) {
        const cell = document.createElement('div');
        cell.className = 'ten-cell';
        if (i < inFrame) {
          cell.classList.add(i < q.a ? 'cell-a' : 'cell-b');
          const node = this._createFruitNode({
            index: i,
            fruit: q.fruit,
            role: i < q.a ? 'basket-a' : 'picked-b',
            delayMs: animatePop ? i * 45 : 0,
            showFinger: this.phase === 'solve' && this.countedIds.size === 0 && i === 0
          });
          cell.appendChild(node);
        }
        frame.appendChild(cell);
      }
      this.dom.fruitStageContent.appendChild(frame);

      // 还有待摘的果子时，把果树云朵放旁边让孩子继续摘进十格盘！
      const remainingToPick = q.b - this.pickedCount;
      if (remainingToPick > 0) {
        const treeCloud = document.createElement('div');
        treeCloud.className = 'fruit-tree-cloud';
        treeCloud.id = 'basket-b';
        for (let j = 0; j < remainingToPick; j++) {
          const idx = inFrame + j;
          const node = this._createFruitNode({
            index: idx,
            fruit: q.fruit,
            role: 'tree-pick',
            delayMs: 0,
            showFinger: j === 0
          });
          node.classList.add('action-ready');
          treeCloud.appendChild(node);
        }
        this.dom.fruitStageContent.appendChild(treeCloud);
      }
    } else {
      let fingerIndex = -1;
      if (this.phase === 'act') {
        for (let i = q.a - 1; i >= 0; i--) {
          if (!this.eatenIndices.has(i)) {
            fingerIndex = i;
            break;
          }
        }
      } else if (this.phase === 'solve' && this.countedIds.size === 0) {
        for (let i = 0; i < q.a; i++) {
          if (!this.eatenIndices.has(i)) {
            fingerIndex = i;
            break;
          }
        }
      }

      for (let i = 0; i < 10; i++) {
        const cell = document.createElement('div');
        cell.className = 'ten-cell';
        if (i < q.a) {
          const isEaten = this.eatenIndices.has(i);
          cell.classList.add(isEaten ? 'cell-b' : 'cell-a');
          const node = this._createFruitNode({
            index: i,
            fruit: q.fruit,
            role: isEaten ? 'eaten' : this.phase === 'act' ? 'feedable' : 'countable',
            delayMs: animatePop ? i * 45 : 0,
            showFinger: i === fingerIndex
          });
          if (!isEaten && this.phase === 'act') {
            node.classList.add('action-ready');
          }
          cell.appendChild(node);
        }
        frame.appendChild(cell);
      }
      this.dom.fruitStageContent.appendChild(frame);
    }
  }

  _createFruitNode({ index, fruit, role, delayMs = 0, showFinger = false }) {
    const isEaten = role === 'eaten';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `fruit-item${isEaten ? ' eaten' : ''}`;
    btn.dataset.index = String(index);
    btn.dataset.role = role;
    btn.dataset.eaten = isEaten ? 'true' : 'false';
    if (delayMs > 0) {
      btn.style.animationDelay = `${delayMs}ms`;
    } else {
      btn.style.animation = 'none';
    }
    btn.setAttribute('aria-label', fruit.name);
    btn.innerHTML = fruit.svg;

    // 保留 solve 阶段已点过的计数泡泡
    if (this.phase === 'solve' && !isEaten && this.countedIds.has(index)) {
      const n = this.countedIds.get(index);
      btn.classList.add('counted');
      const badge = document.createElement('span');
      badge.className = 'count-badge';
      badge.textContent = String(n);
      btn.appendChild(badge);
    }

    // 零门槛视觉小手指引导
    if (showFinger) {
      const finger = document.createElement('span');
      finger.className = 'tap-finger-guide';
      finger.textContent = '👆';
      finger.setAttribute('aria-hidden', 'true');
      btn.appendChild(finger);
    }

    btn.addEventListener('click', () => this._handleFruitClick(btn, index, role));
    return btn;
  }

  // ================= 统一水果点击分发 =================
  _handleFruitClick(btn, index, role) {
    if (this.isLocked || this.isAutoRunning) return;
    const q = this.question;
    if (!q) return;

    // ----- Phase 1: 动手摘果子 / 喂小熊 -----
    if (this.phase === 'act') {
      if (q.op === 'add') {
        if (role !== 'tree-pick') {
          audio.playClick();
          const tip = '点右边绿色果树上的果子，摘进篮子里吧！';
          this.dom.playSpeech.textContent = tip;
          audio.speak(tip);
          return;
        }
        this._pickOneFruit();
      } else {
        if (role === 'eaten') {
          audio.playClick();
          return;
        }
        this._feedOneFruit(btn, index);
      }
      return;
    }

    // ----- Phase 2: 一一对应点数 -----
    if (role === 'eaten') {
      audio.playClick();
      const msg = '这个已经被吃掉啦，我们数新鲜的果子吧！';
      this.dom.playSpeech.textContent = msg;
      audio.speak(msg);
      return;
    }

    // 一旦孩子开始点水果，移除引导小手指
    this.dom.fruitStageContent.querySelectorAll('.tap-finger-guide').forEach((el) => el.remove());

    const activeTotal = q.answer;
    if (this.countedIds.size >= activeTotal && this.countedIds.has(index)) {
      this._resetFruitCounts();
    }

    let num;
    if (this.countedIds.has(index)) {
      num = this.countedIds.get(index);
    } else {
      num = this.countedIds.size + 1;
      this.countedIds.set(index, num);
      btn.classList.add('counted');
      const badge = document.createElement('span');
      badge.className = 'count-badge';
      badge.textContent = String(num);
      btn.appendChild(badge);
    }

    btn.classList.remove('bounce-now');
    void btn.offsetWidth;
    btn.classList.add('bounce-now');

    audio.playCountPop(num);
    audio.speakNumber(num);

    if (this.countedIds.size === activeTotal) {
      this._schedule(() => {
        if (!this.isLocked && this.phase === 'solve') {
          const doneMsg = `数完啦！一共有 ${activeTotal} ${q.fruit.unit}，快点下面数字 ${activeTotal} 吧！`;
          this.dom.playSpeech.textContent = doneMsg;
          audio.speak(doneMsg);
        }
      }, 450);
    }
  }

  _pickOneFruit() {
    const q = this.question;
    if (this.pickedCount >= q.b) return;

    this.pickedCount += 1;
    audio.playCountPop(this.pickedCount);
    audio.speakNumber(this.pickedCount);
    this._renderPlayBuddy('happy');
    this._renderActionBanner();
    this._renderStageFruits({ animatePop: false });

    // 给刚落进篮子的最新那颗水果加上弹跳感
    const newIdx = q.a + this.pickedCount - 1;
    const landed = this.dom.fruitStageContent.querySelector(`.fruit-item[data-index="${newIdx}"]`);
    if (landed) {
      landed.classList.add('bounce-now');
    }

    if (this.pickedCount >= q.b) {
      this._schedule(() => this._enterSolvePhase(), 420);
    } else {
      this._schedule(() => {
        if (this.phase === 'act') this._renderPlayBuddy('idle');
      }, 450);
    }
  }

  _feedOneFruit(btn, index) {
    const q = this.question;
    if (this.eatenIndices.has(index) || this.eatenIndices.size >= q.b) return;

    this.eatenIndices.add(index);
    audio.playMunch();
    this._renderPlayBuddy('eating');
    btn.classList.remove('action-ready');
    btn.classList.add('eating-anim');
    this._renderActionBanner();

    const fedNow = this.eatenIndices.size;
    audio.speakNumber(fedNow);

    this._schedule(() => {
      this._renderStageFruits({ animatePop: false });
      if (fedNow >= q.b) {
        this._renderPlayBuddy('happy');
        this._schedule(() => this._enterSolvePhase(), 460);
      }
    }, 260);
  }

  /**
   * 如果在 Phase 1 点了“帮我数”，温柔自动演示剩下的摘/喂动作
   */
  _autoFinishAction() {
    const q = this.question;
    if (!q || this.isAutoRunning || this.phase !== 'act') return;
    this.isAutoRunning = true;

    if (q.op === 'add') {
      const remaining = q.b - this.pickedCount;
      for (let i = 0; i < remaining; i++) {
        this._schedule(() => {
          this._pickOneFruit();
          if (i === remaining - 1) {
            this.isAutoRunning = false;
          }
        }, i * 380);
      }
    } else {
      const remaining = q.b - this.eatenIndices.size;
      const available = [];
      for (let i = q.a - 1; i >= 0; i--) {
        if (!this.eatenIndices.has(i)) available.push(i);
      }
      const toFeed = available.slice(0, remaining);
      toFeed.forEach((idx, step) => {
        this._schedule(() => {
          const el = this.dom.fruitStageContent.querySelector(`.fruit-item[data-index="${idx}"]`);
          if (el) {
            this._feedOneFruit(el, idx);
          }
          if (step === toFeed.length - 1) {
            this.isAutoRunning = false;
          }
        }, step * 420);
      });
    }
  }

  _resetFruitCounts() {
    this.countedIds.clear();
    this.dom.fruitStageContent.querySelectorAll('.fruit-item').forEach((el) => {
      el.classList.remove('counted', 'bounce-now');
      const badge = el.querySelector('.count-badge');
      if (badge) badge.remove();
    });
  }

  _runAutoCount() {
    if (this.isLocked || this.isAutoRunning || !this.question) return;
    this._resetFruitCounts();
    this.dom.fruitStageContent.querySelectorAll('.tap-finger-guide').forEach((el) => el.remove());

    const activeNodes = Array.from(
      this.dom.fruitStageContent.querySelectorAll('.fruit-item')
    ).filter((el) => el.dataset.eaten !== 'true');

    if (activeNodes.length === 0) {
      const zeroMsg = '全都吃光光啦，一个也没有，就是 0 哦！';
      this.dom.playSpeech.textContent = zeroMsg;
      audio.speak(zeroMsg);
      return;
    }

    this.isAutoRunning = true;
    this.dom.btnAutoCount.classList.remove('pulse-hint');
    this.dom.playSpeech.textContent = '跟着我一起一个一个数哦！';

    activeNodes.forEach((node, idx) => {
      this._schedule(() => {
        const count = idx + 1;
        const fruitIdx = Number(node.dataset.index);
        this.countedIds.set(fruitIdx, count);
        node.classList.add('counted', 'bounce-now');
        const badge = document.createElement('span');
        badge.className = 'count-badge';
        badge.textContent = String(count);
        node.appendChild(badge);
        audio.playCountPop(count);
        audio.speakNumber(count);

        if (count === activeNodes.length) {
          this._schedule(() => {
            this.isAutoRunning = false;
            if (!this.isLocked) {
              const finishMsg = `一共是 ${count} 个！快选数字 ${count} 吧！`;
              this.dom.playSpeech.textContent = finishMsg;
              audio.speak(finishMsg);
            }
          }, 480);
        }
      }, idx * 540);
    });
  }

  _highlightEquationPart(part) {
    if (!this.question || this.isLocked) return;
    const q = this.question;
    const num = part === 'a' ? q.a : q.b;
    audio.playCountPop(Math.max(1, num));
    audio.speakNumber(num);

    const items = Array.from(this.dom.fruitStageContent.querySelectorAll('.fruit-item'));
    items.forEach((el) => {
      const idx = Number(el.dataset.index);
      const match =
        q.op === 'add'
          ? part === 'a'
            ? idx < q.a
            : idx >= q.a
          : part === 'a'
          ? true
          : el.dataset.eaten === 'true';
      if (match) {
        el.classList.remove('bounce-now');
        void el.offsetWidth;
        el.classList.add('bounce-now');
      }
    });
  }

  // ================= 答题积木与正向激励 =================
  _buildOptions(answer) {
    const maxN = this.state.maxNumber;
    const set = new Set([answer]);
    const candidates = [];

    for (let d = 1; d <= maxN; d++) {
      if (answer + d <= maxN) candidates.push(answer + d);
      if (answer - d >= 0) candidates.push(answer - d);
    }

    for (const c of candidates) {
      if (set.size >= 4) break;
      if (Math.random() < 0.72) set.add(c);
    }
    for (const c of candidates) {
      if (set.size >= 4) break;
      set.add(c);
    }

    const arr = Array.from(set);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  _renderAnswerOptions(answer, showDots = false) {
    const options = this._buildOptions(answer);
    this.dom.answerTray.innerHTML = '';

    options.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ans-btn color-${idx % 4}`;
      btn.dataset.val = String(val);
      btn.innerHTML = `
        <span class="ans-num">${val}</span>
        <span class="ans-dots" aria-hidden="true">${showDots ? this._makeDotsHtml(val) : ''}</span>
      `;
      btn.addEventListener('click', () => this._handleAnswer(btn, val));
      this.dom.answerTray.appendChild(btn);
    });
  }

  _makeDotsHtml(n) {
    if (n <= 0) return '';
    return '<i class="ans-dot"></i>'.repeat(n);
  }

  _revealOptionDots() {
    this.dom.answerTray.querySelectorAll('.ans-btn').forEach((btn) => {
      const val = Number(btn.dataset.val);
      const dotsEl = btn.querySelector('.ans-dots');
      if (dotsEl && !dotsEl.innerHTML) {
        dotsEl.innerHTML = this._makeDotsHtml(val);
      }
    });
  }

  _handleAnswer(btn, value) {
    if (this.isLocked || btn.disabled) return;
    const q = this.question;

    if (value === q.answer) {
      this.isLocked = true;
      this.isAutoRunning = false;
      btn.classList.add('correct-win');
      this.dom.eqAnswer.textContent = String(q.answer);
      this.dom.eqAnswer.classList.add('solved');

      this._renderPlayBuddy('happy');
      const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
      this.dom.playSpeech.textContent = `🎉 ${q.a} ${q.op === 'add' ? '+' : '−'} ${q.b} = ${q.answer}！${praise}`;

      audio.playCorrect();
      audio.speak(praise);
      this.confetti.burst(65);

      const prevStars = this.state.stars;
      this.state.stars += 1;
      this.roundStars = (this.roundStars % 5) + 1;
      this._saveState();

      this.dom.starCount.textContent = String(this.state.stars);
      this.dom.btnStars.classList.remove('pop');
      void this.dom.btnStars.offsetWidth;
      this.dom.btnStars.classList.add('pop');
      this._renderProgressDots();

      const unlocked = this._checkNewUnlock(prevStars, this.state.stars);
      if (unlocked) {
        this._schedule(() => this._showUnlockModal(unlocked), 950);
      } else {
        this._schedule(() => {
          if (this.roundStars === 5) {
            this.roundStars = 0;
            this._renderProgressDots();
          }
          this._nextQuestion();
        }, 1680);
      }
    } else {
      this.wrongAttempts += 1;
      btn.disabled = true;
      btn.classList.add('wrong-tried');
      audio.playGentleWrong();
      this._renderPlayBuddy('thinking');

      const hintText =
        this.wrongAttempts === 1
          ? '差一点点哦，点一点水果再数一数吧！'
          : '没关系，点“帮我数”我们一起数出来！';
      this.dom.playSpeech.textContent = hintText;
      audio.speak(hintText);

      this._revealOptionDots();
      this.dom.btnAutoCount.classList.add('pulse-hint');
    }
  }

  _checkNewUnlock(prevStars, newStars) {
    const newBuddy = BUDDIES.find(
      (b) => b.unlockStars > prevStars && b.unlockStars <= newStars
    );
    if (newBuddy) return { type: 'buddy', item: newBuddy };

    const newSticker = STICKERS.find(
      (s) => s.unlockStars > prevStars && s.unlockStars <= newStars
    );
    if (newSticker) return { type: 'sticker', item: newSticker };

    return null;
  }

  _showUnlockModal({ type, item }) {
    audio.playCelebration();
    this.confetti.burst(95);

    if (type === 'buddy') {
      this.state.selectedBuddyId = item.id;
      this._saveState();
      this.dom.unlockVisual.innerHTML = item.render('happy');
      this.dom.unlockTitle.textContent = `解锁新伙伴：${item.name}！`;
      this.dom.unlockDesc.textContent = `${item.name}已经加入你的果园，现在由它陪你一起玩啦！`;
      audio.speak(`太棒啦！你解锁了新伙伴${item.name}！`);
    } else {
      this.dom.unlockVisual.innerHTML = `<span>${item.emoji}</span>`;
      this.dom.unlockTitle.textContent = `获得新贴纸：${item.name}！`;
      this.dom.unlockDesc.textContent = `已收藏到你的魔法果园贴纸墙，真厉害！`;
      audio.speak(`哇！你获得了新贴纸，${item.name}！`);
    }

    this.dom.modalUnlock.classList.remove('hidden');
  }

  // ================= 自由数数乐园（4岁启蒙模式） =================
  _renderExplorePicker() {
    this.dom.exploreFruitPicker.innerHTML = '';
    FRUITS.forEach((fruit, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fruit-pick-btn${idx === this.exploreFruitIndex ? ' active' : ''}`;
      btn.title = fruit.name;
      btn.innerHTML = fruit.svg;
      btn.addEventListener('click', () => {
        audio.playClick();
        this.exploreFruitIndex = idx;
        this._renderExplorePicker();
        this._renderExploreStage('happy');
        audio.speak(`换成${fruit.name}啦，现在有 ${this.exploreCount} ${fruit.unit}${fruit.name}！`);
      });
      this.dom.exploreFruitPicker.appendChild(btn);
    });
  }

  _changeExploreCount(delta) {
    const next = this.exploreCount + delta;
    if (next < 0 || next > 10) return;

    this.exploreCount = next;
    const fruit = FRUITS[this.exploreFruitIndex];
    const buddy = this._getCurrentBuddy();

    if (delta > 0) {
      audio.playCountPop(Math.max(1, next));
      this._renderExploreStage('happy');
      const text = `放进 1 ${fruit.unit}，现在有 ${next} ${fruit.unit}${fruit.name}！`;
      this.dom.exploreSpeech.textContent = text;
      audio.speak(text);
    } else {
      audio.playMunch();
      this._renderExploreStage('eating');
      const text =
        next === 0
          ? `${buddy.name}全吃光啦，现在是 0 ${fruit.unit}！`
          : `${buddy.name}吃掉 1 ${fruit.unit}，还剩 ${next} ${fruit.unit}${fruit.name}！`;
      this.dom.exploreSpeech.textContent = text;
      audio.speak(text);
    }
  }

  _renderExploreStage(buddyMood = 'idle') {
    const fruit = FRUITS[this.exploreFruitIndex];
    const buddy = this._getCurrentBuddy();

    this.dom.exploreBuddyArt.innerHTML = buddy.render(buddyMood);
    this.dom.exploreNumber.textContent = String(this.exploreCount);
    this.dom.exploreUnit.textContent = `${fruit.unit}${fruit.name}`;

    this.dom.exploreMinus.disabled = this.exploreCount <= 0;
    this.dom.explorePlus.disabled = this.exploreCount >= 10;

    this.dom.exploreTenFrame.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const cell = document.createElement('div');
      cell.className = 'ten-cell';
      if (i < this.exploreCount) {
        cell.classList.add(i < 5 ? 'cell-a' : 'cell-b');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fruit-item';
        btn.style.animation = 'none';
        btn.innerHTML = `${fruit.svg}<span class="count-badge">${i + 1}</span>`;
        btn.addEventListener('click', () => {
          btn.classList.remove('bounce-now');
          void btn.offsetWidth;
          btn.classList.add('bounce-now');
          audio.playCountPop(i + 1);
          audio.speakNumber(i + 1);
        });
        cell.appendChild(btn);
      }
      this.dom.exploreTenFrame.appendChild(cell);
    }
  }

  // ================= 伙伴与贴纸收藏屋 =================
  _openCollectionModal() {
    this.dom.buddyCollectionGrid.innerHTML = '';
    BUDDIES.forEach((buddy) => {
      const unlocked = this.state.stars >= buddy.unlockStars;
      const selected = this.state.selectedBuddyId === buddy.id;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `collect-item ${unlocked ? 'unlocked' : 'locked'}${selected ? ' selected' : ''}`;
      card.innerHTML = `
        <div class="collect-art">${buddy.render(selected ? 'happy' : 'idle')}</div>
        <div class="collect-name">${buddy.name}</div>
        <div class="collect-meta">${
          selected ? '陪伴中' : unlocked ? '点我切换' : `需要 ${buddy.unlockStars} ⭐`
        }</div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          audio.playCountPop(6);
          this.state.selectedBuddyId = buddy.id;
          this._saveState();
          this._renderHomeBuddy('idle');
          if (this.view === 'play') this._renderPlayBuddy('happy');
          if (this.view === 'explore') this._renderExploreStage('happy');
          audio.speak(`你好呀，现在由${buddy.name}陪你玩！`);
          this._openCollectionModal();
        });
      }
      this.dom.buddyCollectionGrid.appendChild(card);
    });

    this.dom.stickerCollectionGrid.innerHTML = '';
    STICKERS.forEach((sticker) => {
      const unlocked = this.state.stars >= sticker.unlockStars;
      const card = document.createElement('div');
      card.className = `collect-item ${unlocked ? 'unlocked' : 'locked'}`;
      card.innerHTML = `
        <div class="collect-art">${sticker.emoji}</div>
        <div class="collect-name">${sticker.name}</div>
        <div class="collect-meta">${unlocked ? '已点亮 ✨' : `需要 ${sticker.unlockStars} ⭐`}</div>
      `;
      this.dom.stickerCollectionGrid.appendChild(card);
    });

    this.dom.modalCollection.classList.remove('hidden');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MagicOrchardGame();
});
