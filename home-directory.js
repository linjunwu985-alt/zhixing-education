/* 知性 · 首页视觉叙事（Hero 关键词轮播、堆叠图版、搜索、章节导航）与专题页。 */
(() => {
  'use strict';
  const en = () => window.ZHIXING_I18N?.getLocale?.() === 'en';
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Topic data (used by topic pages and fallback links)
     ------------------------------------------------------------------ */
  const items = [
    { id: 'body', zh: '认识身体', en: 'The Human Reproductive System', query: '身体', image: 'assets/visuals/body-silhouette.jpg' },
    { id: 'puberty', zh: '青春期', en: 'Puberty and Growing Up', query: '青春期', image: 'assets/visuals/growth-sunrise.jpg' },
    { id: 'period', zh: '月经周期', en: 'Menstrual Cycle', query: '月经', image: 'assets/home/pexels-3958548.jpg' },
    { id: 'relationships', zh: '关系与沟通', en: 'Relationships and Communication', query: '沟通', image: 'assets/visuals/support-talk.jpg' },
    { id: 'boundaries', zh: '身体边界与同意', en: 'Boundaries and Consent', query: '边界', image: 'assets/visuals/talk-table.jpg' },
    { id: 'intimacy', zh: '性行为', en: 'Sexual Activity', query: '亲密', image: 'assets/home/pexels-30756622.jpg' },
    { id: 'physiology', zh: '性生理', en: 'Sexual Physiology', query: '身体反应', image: 'assets/home/pexels-5995033.jpg' },
    { id: 'gender', zh: '性取向', en: 'Sexual Orientation', query: '性取向', image: 'assets/home/pexels-7698665.jpg' },
    { id: 'contraception', zh: '避孕', en: 'Contraception', query: '避孕', image: 'assets/visuals/pills-blue.jpg' },
    { id: 'sti', zh: '性传播疾病', en: 'Sexually Transmitted Infections', query: '感染', image: 'assets/home/pexels-13105348.jpg' },
    { id: 'privacy', zh: '性与信息', en: 'Sex and Information', query: '隐私', image: 'assets/home/pexels-5554650.jpg' }
  ];
  const topicMappings = {
    puberty: { articles: ['p04', 'prior-puberty', 'new-y04', 'new-y07', 'adult-breast-development-diversity', 'adult-anatomy-semen-dreams'], lessons: ['puberty-periods', 'puberty-changes'], topics: ['puberty'], keywords: ['青春期', '身体发育', '生长发育', '遗精', '月经初潮'] },
    period: { articles: ['p03', 'new-y05', 'adult-period-cycle-products', 'adult-anatomy-eggs-ovulation', 'extra-menopause-comfort', 'extra-unusual-bleeding'], lessons: ['puberty-periods'], topics: ['period', 'menstruation'], keywords: ['月经', '经期', '痛经', '绝经'] },
    relationships: { articles: ['p02', 'p05', 'prior-consent', 'prior-intimacy', 'new-y03', 'new-y08', 'extra-desire-communication', 'knowledge-controlling-relationship'], lessons: ['consent-dialogue', 'adult-communication', 'adult-first-intimacy'], topics: ['relationships'], keywords: ['亲密关系', '伴侣沟通', '朋友之间', '同伴压力'] },
    boundaries: { articles: ['p01', 'p05', 'prior-consent', 'prior-support', 'new-y01', 'new-y02', 'new-y11', 'age-preschool-body-boundaries', 'age-primary-school-respect'], lessons: ['care-respect', 'child-boundary', 'consent-dialogue', 'age-lesson-preschool-boundaries', 'age-lesson-primary-respect'], topics: ['boundaries', 'consent'], keywords: ['身体边界', '身体自主', '性同意', '尊重边界'] },
    intimacy: { articles: ['p08', 'prior-intimacy', 'prior-pain', 'prior-myths', 'extra-desire-communication', 'extra-menopause-comfort', 'extra-postpartum-intimacy', 'age-adult-intimacy-basics', 'age-adult-myths-evidence'], lessons: ['adult-communication', 'adult-first-intimacy'], topics: ['intimacy'], keywords: ['亲密接触', '亲密行为', '性行为', '性交疼痛'] },
    physiology: { articles: ['age-adult-arousal-variations', 'prior-body-vulva', 'prior-body-penis', 'extra-erection-care', 'adult-anatomy-vulva-clitoris', 'adult-anatomy-semen-dreams', 'extra-desire-communication', 'extra-menopause-comfort', 'age-adult-myths-evidence'], lessons: ['adult-communication'], topics: ['physiology', 'sexual-physiology'], keywords: ['性生理', '性反应', '身体反应', '性唤起', '性高潮', '勃起变化'] },
    gender: { articles: ['p02', 'new-y10', 'knowledge-gender-orientation'], lessons: [], topics: ['gender', 'orientation'], keywords: ['性别认同', '性别表达', '性取向'] },
    contraception: { articles: ['p07', 'prior-contraception', 'prior-condom', 'prior-emergency', 'prior-pregnancy-test', 'extra-barrier-care', 'extra-fertility-planning', 'knowledge-fertility-window', 'knowledge-contraception-compare', 'knowledge-pregnancy-options'], lessons: ['protect-pregnancy-sti', 'adult-health-options', 'adult-condom-steps'], topics: ['contraception'], keywords: ['避孕', '安全套', '受孕', '怀孕检测', '验孕'] },
    sti: { articles: ['p07', 'prior-sti', 'prior-hiv-pep', 'extra-hpv-screen', 'extra-hepatitis-b', 'extra-testing-window', 'extra-barrier-care', 'knowledge-sti-specific', 'knowledge-hiv-treatment', 'topic-sti-syphilis', 'topic-sti-gonorrhoea', 'topic-sti-genital-warts', 'topic-sti-hiv-aids'], lessons: ['protect-pregnancy-sti', 'urgent-care'], topics: ['sti', 'sexual-health-infections'], keywords: ['性传播感染', '性传播疾病', '梅毒', '淋病', '衣原体', 'HIV', 'HPV'] },
    privacy: { articles: ['p01', 'p06', 'new-y02', 'new-y06', 'new-y09', 'new-y11', 'age-primary-school-respect', 'knowledge-check-claims'], lessons: ['child-privacy', 'online-pressure', 'age-lesson-primary-respect'], topics: ['privacy', 'information'], keywords: ['网络隐私', '网络安全', '健康信息', '私密照片', '网络骚扰'] }
  };

  /* ------------------------------------------------------------------
     Unified search
     ------------------------------------------------------------------ */
  function searchUnified(query) {
    const q = String(query || '').trim();
    const input = document.getElementById('unified-query');
    const type = document.getElementById('unified-audience');
    if (type) {
      type.value = '';
      type.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (input) {
      input.value = q;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (location.hash !== '#knowledge') location.hash = '#knowledge';
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.getElementById('cine-search')?.addEventListener('submit', event => {
    event.preventDefault();
    searchUnified(document.getElementById('cine-query')?.value);
  });
  document.querySelectorAll('[data-cine-query]').forEach(button => {
    button.addEventListener('click', () => {
      const query = button.dataset.cineQuery || '';
      const input = document.getElementById('cine-query');
      if (input) input.value = query;
      searchUnified(query);
    });
  });

  /* ------------------------------------------------------------------
     Hero keyword rotator
     ------------------------------------------------------------------ */
  const keyword = document.getElementById('cine-keyword');
  const track = document.getElementById('cine-keyword-track');
  const keywordWords = track ? Array.from(track.children) : [];
  const KEYWORD_COUNT = keywordWords.length;
  let keywordIndex = 0;
  let keywordTimer = 0;
  let keywordHover = false;
  let keywordFocus = false;
  let keywordVisible = true;
  let keywordSnap = 0;

  function keywordLabel(index) {
    const word = keywordWords[index]?.textContent || '';
    return en() ? `Next keyword, currently ${word}` : `切换关键词，当前为${word}`;
  }
  function setKeywordPosition(n, animate = true) {
    if (!track || !KEYWORD_COUNT) return;
    window.clearTimeout(keywordSnap);
    track.style.transition = animate && !reducedMotion() ? '' : 'none';
    track.style.setProperty('--kw', String(n));
    if (n >= KEYWORD_COUNT) {
      keywordSnap = window.setTimeout(() => {
        track.style.transition = 'none';
        track.style.setProperty('--kw', '0');
        requestAnimationFrame(() => { track.style.transition = ''; });
      }, reducedMotion() ? 0 : 720);
      keywordIndex = 0;
    } else {
      keywordIndex = n;
    }
    if (keyword) keyword.setAttribute('aria-label', keywordLabel(keywordIndex));
  }
  function advanceKeyword() {
    if (!track || !KEYWORD_COUNT) return;
    const from = Number(track.style.getPropertyValue('--kw') || keywordIndex);
    if (from >= KEYWORD_COUNT) setKeywordPosition(1);
    else setKeywordPosition(from + 1);
  }
  function scheduleKeyword() {
    window.clearTimeout(keywordTimer);
    if (keywordHover || keywordFocus || !keywordVisible || document.hidden || reducedMotion()) return;
    keywordTimer = window.setTimeout(() => {
      advanceKeyword();
      scheduleKeyword();
    }, 2900);
  }
  if (keyword && track && KEYWORD_COUNT) {
    const clone = keywordWords[0].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
    track.style.setProperty('--kw', '0');
    keyword.addEventListener('click', () => {
      advanceKeyword();
      scheduleKeyword();
    });
    keyword.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { keywordHover = true; scheduleKeyword(); } });
    keyword.addEventListener('pointerleave', () => { keywordHover = false; scheduleKeyword(); });
    keyword.addEventListener('focus', () => { keywordFocus = true; scheduleKeyword(); });
    keyword.addEventListener('blur', () => { keywordFocus = false; scheduleKeyword(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        keywordVisible = entries.some(entry => entry.isIntersecting);
        scheduleKeyword();
      }).observe(keyword);
    }
    document.addEventListener('visibilitychange', scheduleKeyword);
    scheduleKeyword();
  }

  /* ------------------------------------------------------------------
     Homepage copy (zh / en)
     ------------------------------------------------------------------ */
  const copyEN = {
    eyebrow: 'ZHIXING · THE GROWTH GUIDE<span>知性</span>',
    heroLine1Pre: 'Start with', heroLine1Post: '',
    heroLine2: 'Know yourself.',
    heroDesc: 'Bodies, relationships, puberty and health — explained clearly, carefully and without shame.',
    heroCta1: 'Start exploring', heroCta2: 'Ask a question',
    p1tag: 'Body', p1title: 'Know your body,<br>lose the fear.',
    p1desc: 'From reproductive anatomy to periods and puberty — clear diagrams that make the facts easy to see.',
    p1t1: 'Body atlas', p1t2: 'Puberty', p1t3: 'Menstrual cycle', p1cta: 'Open the body atlas', p1cap: 'Body · Self-knowledge',
    p2tag: 'Growth', p2title: 'Growing up<br>has no timetable.',
    p2desc: 'Everyone has their own pace. Earlier or later, most changes are perfectly normal.',
    p2t1: 'Puberty', p2t2: 'Periods', p2t3: 'Wet dreams', p2cta: 'Understand puberty', p2cap: 'Growth · Your own pace',
    p3tag: 'Relationships', p3title: 'Consent can<br>stop at any time.',
    p3desc: 'Ask first, listen closely. Changing your mind at any point always deserves respect.',
    p3t1: 'Communication', p3t2: 'Boundaries', p3t3: 'Consent', p3cta: 'Boundaries & consent', p3cap: 'Relationships · Listening',
    p4tag: 'Protection', p4title: 'Protect yourself,<br>without embarrassment.',
    p4desc: 'Contraception, condoms, STI prevention and when to see a doctor — know the risks, then choose what suits you.',
    p4t1: 'Contraception', p4t2: 'Condoms', p4t3: 'Prevention', p4cta: 'Contraception & protection', p4cap: 'Protection · Health choices',
    p5tag: 'Support', p5title: 'When you need help,<br>safety comes first.',
    p5desc: 'No login, no age selection. Get to a safe place first, then reach a professional or someone you trust.',
    p5t1: '110 Police', p5t2: '120 Ambulance', p5t3: 'Someone you trust', p5cta: 'Open the help page', p5cap: 'Support · You are not alone',
    findEyebrow: 'KNOWLEDGE BASE · 125 ITEMS',
    findTitle: 'Still have a question?',
    findSub: 'Type what is on your mind. Find lessons, videos and articles in one search.',
    findLabel: 'Search for a question', findBtn: 'Search',
    chip1: 'First period', chip2: 'What is consent?', chip3: 'How to use a condom', chip4: 'Birth control options', chip5: 'HPV vaccine',
    quick1: 'Lessons', quick2: 'Videos', quick3: 'Articles & Q&A', quick4: 'Get help',
    stat1: 'articles', stat2: 'interactive lessons', stat3: 'videos', stat4: 'growth stages',
    creditText: 'Photography from Pexels, used for atmosphere and illustration only · ', creditLink: 'View photographers and licenses'
  };
  const zhCache = {};
  const railLabels = {
    zh: ['开始', '身体', '成长', '关系', '防护', '求助', '搜索'],
    en: ['Start', 'Body', 'Growth', 'Relationships', 'Protection', 'Support', 'Search']
  };
  function applyLocale() {
    const english = en();
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      if (!(key in zhCache)) zhCache[key] = node.innerHTML;
      const value = english && copyEN[key] !== undefined ? copyEN[key] : zhCache[key];
      if (node.innerHTML !== value) node.innerHTML = value;
    });
    document.querySelectorAll('#cine-keyword-track > span').forEach(span => {
      if (!span.dataset.zh) span.dataset.zh = span.textContent;
      span.textContent = english ? (span.dataset.en || span.dataset.zh) : span.dataset.zh;
    });
    const query = document.getElementById('cine-query');
    if (query) {
      if (!query.dataset.zhPh) query.dataset.zhPh = query.placeholder;
      query.placeholder = english ? 'Periods, consent, condoms, HPV…' : query.dataset.zhPh;
    }
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      heroTitle.classList.toggle('is-en', english);
      heroTitle.setAttribute('aria-label', english ? 'Start with your body. Know yourself.' : '从身体开始，认识自己。');
    }
    document.querySelectorAll('.cine-rail button').forEach((button, index) => {
      const label = railLabels[english ? 'en' : 'zh'][index];
      if (!label) return;
      button.setAttribute('aria-label', label);
      const labelNode = button.querySelector('.cine-rail__label');
      if (labelNode) labelNode.textContent = label;
    });
    if (keyword) keyword.setAttribute('aria-label', keywordLabel(keywordIndex));
  }
  window.addEventListener('zhixing:localechange', applyLocale);
  applyLocale();

  /* ------------------------------------------------------------------
     Counts
     ------------------------------------------------------------------ */
  function updateCounts() {
    const set = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = String(value); };
    set('cine-stat-articles', window.CONTENT_DATA?.articles?.length || 92);
    set('cine-stat-lessons', window.TEACHING_LESSONS?.length || 17);
    set('cine-stat-videos', window.EXTRA_VIDEO_INDEX?.length || 9);
  }
  updateCounts();

  /* ------------------------------------------------------------------
     Scroll: plate stacking, hero parallax, chapter rail
     ------------------------------------------------------------------ */
  const hero = document.getElementById('cine-hero');
  const heroBg = hero?.querySelector('.cine-hero__bg');
  const plates = Array.from(document.querySelectorAll('.cine-plate'));
  const rail = document.getElementById('cine-rail');
  const railButtons = Array.from(document.querySelectorAll('.cine-rail button'));
  let ticking = false;

  function isHomeView() {
    const hash = location.hash || '#home';
    return hash === '#home' || hash === '#home-directory' || hash === '#original-home' || hash.startsWith('#cine-');
  }
  function syncRailVisibility() {
    if (!rail) return;
    const show = isHomeView() && document.getElementById('home-page')?.hidden !== true;
    rail.hidden = !show;
    rail.classList.toggle('is-visible', show);
    updateRail();
  }
  function updateRail() {
    if (!rail || rail.hidden) return;
    const line = window.innerHeight * 0.46;
    let activeId = railButtons[0]?.dataset.cineTarget;
    railButtons.forEach(button => {
      const target = document.getElementById(button.dataset.cineTarget);
      if (target && target.getBoundingClientRect().top <= line) activeId = button.dataset.cineTarget;
    });
    railButtons.forEach(button => {
      const active = button.dataset.cineTarget === activeId;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  railButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.cineTarget);
      if (!target) return;
      const top = target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
      window.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' });
    });
  });

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight;
      if (heroBg && !reducedMotion() && y < vh * 1.3) {
        heroBg.style.transform = `translate3d(0, ${Math.min(y * 0.16, 150).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (window.innerWidth > 820 && !reducedMotion()) {
        plates.forEach((plate, index) => {
          const next = plates[index + 1];
          if (!next) { plate.style.setProperty('--stack', '0'); return; }
          const progress = clamp(1 - next.getBoundingClientRect().top / vh, 0, 1);
          plate.style.setProperty('--stack', progress.toFixed(3));
        });
      } else {
        plates.forEach(plate => plate.style.setProperty('--stack', '0'));
      }
      updateRail();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && keywordFocus) keyword.blur();
  });
  syncRailVisibility();
  onScroll();

  /* ------------------------------------------------------------------
     Toast-less reveal for plates / find (progressive enhancement)
     ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !reducedMotion()) {
    const revealTargets = document.querySelectorAll('.cine-find .cine-wrap > *, .cine-stats .cine-stats__row > div');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(node => { node.classList.add('cine-reveal'); io.observe(node); });
  }

  /* ------------------------------------------------------------------
     Topic page
     ------------------------------------------------------------------ */
  const topicView = document.getElementById('topic-view');
  const home = document.getElementById('home-page');
  const articleView = document.getElementById('article-view');
  const data = window.CONTENT_DATA;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  };
  const arrowSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bodyGroups = [
    { title: '女性生殖结构', ids: ['adult-anatomy-internal-female', 'adult-anatomy-vulva-clitoris', 'adult-anatomy-hymen', 'prior-body-vulva', 'adult-vaginal-discharge', 'adult-breast-development-diversity'] },
    { title: '男性生殖结构', ids: ['adult-anatomy-internal-male', 'prior-body-penis', 'adult-foreskin-care', 'extra-erection-care', 'adult-anatomy-semen-dreams'] },
    { title: '生殖细胞与身体发育', ids: ['adult-anatomy-eggs-ovulation', 'adult-anatomy-development'] },
    { title: '发育、月经与身体变化', ids: ['prior-puberty', 'p03', 'new-y04', 'adult-period-cycle-products', 'age-adult-arousal-variations'] },
    { title: '身体护理与常见问题', ids: ['p11', 'age-preschool-body-boundaries', 'new-y01', 'age-primary-life-origin', 'extra-menopause-comfort', 'extra-postpartum-intimacy', 'knowledge-self-body'] }
  ];

  function articleCard(entry) {
    const card = make('article', 'topic-entry');
    const fallbackMap = {
      body: 'assets/visuals/body-silhouette.jpg',
      sexuality: 'assets/visuals/body-silhouette.jpg',
      health: 'assets/visuals/pills-blue.jpg',
      safety: 'assets/visuals/support-talk.jpg',
      relationships: 'assets/visuals/talk-table.jpg',
      skills: 'assets/visuals/growth-sunrise.jpg',
      gender: 'assets/home/pexels-7698665.jpg',
      rights: 'assets/home/pexels-7394448.jpg'
    };
    const imgUrl = entry.illustration?.url || fallbackMap[entry.topic] || 'assets/visuals/blossom.jpg';
    const image = make('img', `topic-entry-image ${imgUrl.includes('/anatomy/') ? 'is-diagram' : 'is-photo'}`);
    image.src = imgUrl;
    image.alt = entry.illustration?.alt || entry.title || '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    card.append(image);
    const text = make('div', 'topic-entry-copy');
    text.append(make('p', 'topic-entry-type', '科普文章'));
    const title = make('h3', 'topic-entry-title');
    const link = make('a', '', entry.title);
    link.href = `#read/${encodeURIComponent(entry.id)}`;
    link.addEventListener('click', () => {
      window.ZHIXING_TOPIC_ORIGIN = { hash: location.hash, articleId: entry.id, stage: window.AGE_STAGE.get() };
    });
    title.append(link);
    text.append(title, make('p', 'topic-entry-summary', entry.summary || entry.question || ''));
    const cta = make('span', 'topic-entry-cta');
    cta.innerHTML = `阅读文章${arrowSvg}`;
    text.append(cta);
    if (entry.illustration?.url && entry.illustration.sourceUrl) {
      const credit = make('a', 'topic-entry-credit', '图片来源与许可 ↗');
      credit.href = entry.illustration.sourceUrl;
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      text.append(credit);
    }
    card.append(text);
    return card;
  }

  function lessonCard(entry) {
    const card = make('article', 'topic-entry topic-entry--lesson');
    const text = make('div', 'topic-entry-copy');
    text.append(make('p', 'topic-entry-type', '互动课程'));
    const title = make('h3', 'topic-entry-title');
    const link = make('a', '', entry.title);
    link.href = `#lesson-${encodeURIComponent(entry.id)}`;
    link.addEventListener('click', () => {
      ['teaching-audience', 'teaching-topic'].forEach(id => {
        const select = document.getElementById(id);
        if (select && select.value) { select.value = ''; select.dispatchEvent(new Event('change')); }
      });
      const target = document.getElementById(`lesson-${entry.id}`);
      if (target) target.open = true;
    });
    title.append(link);
    text.append(title, make('p', 'topic-entry-summary', entry.summary || ''));
    const cta = make('span', 'topic-entry-cta');
    cta.innerHTML = `开始课程${arrowSvg}`;
    text.append(cta);
    text.append(make('p', 'topic-entry-meta', [entry.duration, '情境练习'].filter(Boolean).join(' · ')));
    card.append(text);
    return card;
  }

  function addGroup(container, title, entries, renderer) {
    if (!entries.length) return;
    const section = make('section', 'topic-group');
    section.append(make('h2', 'topic-group-title', title));
    const grid = make('div', 'topic-entry-grid');
    entries.forEach(entry => grid.append(renderer(entry)));
    section.append(grid);
    container.append(section);
  }

  function renderTopic() {
    if (!topicView) return;
    if (!location.hash.startsWith('#topic/')) {
      topicView.hidden = true;
      if (!location.hash.startsWith('#read/')) window.ZHIXING_TOPIC_ORIGIN = null;
      return;
    }
    const id = decodeURIComponent(location.hash.slice(7));
    const topic = items.find(x => x.id === id);
    home.hidden = true;
    articleView.hidden = true;
    topicView.hidden = false;
    topicView.replaceChildren();
    const content = make('div', 'topic-inner');
    const back = make('a', 'topic-back', '← 返回首页');
    back.href = '#home';
    content.append(back);
    if (!topic) {
      content.append(make('h1', 'topic-heading', '没有找到这个专题'), make('p', 'topic-intro', '返回首页浏览其他主题。'));
      topicView.append(content);
      return;
    }
    const name = en() ? topic.en : topic.zh;
    const banner = make('div', 'topic-hero');
    const image = make('img', 'topic-hero-image');
    image.src = topic.image;
    image.alt = '';
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    const titleBox = make('div', 'topic-hero-text');
    titleBox.append(make('p', 'topic-hero-kicker', topic.en), make('h1', 'topic-heading', name));
    const sub = make('p', 'topic-hero-sub', '');
    titleBox.append(sub);
    banner.append(image, titleBox);
    content.append(banner);

    const available = (data?.articles || []).filter(entry => window.AGE_STAGE.allowsArticle(entry));
    const lessons = (window.TEACHING_LESSONS || []).filter(entry => window.AGE_STAGE.allowsLesson(entry));
    const pending = make('div', 'topic-body');
    let articleTotal = 0;
    let lessonTotal = 0;
    if (id === 'body') {
      window.renderTopicGuide?.(pending, id);
      const used = new Set();
      bodyGroups.forEach(group => {
        const chosen = group.ids.map(key => available.find(x => x.id === key)).filter(Boolean);
        chosen.forEach(x => used.add(x.id));
        articleTotal += chosen.length;
        addGroup(pending, group.title, chosen, articleCard);
      });
      const rest = available.filter(x => x.topic === 'body' && !used.has(x.id));
      articleTotal += rest.length;
      addGroup(pending, '更多身体知识', rest, articleCard);
      const relatedLessons = lessons.filter(x => x.topic === 'body');
      lessonTotal = relatedLessons.length;
      addGroup(pending, '相关课程', relatedLessons, lessonCard);
    } else {
      window.renderTopicGuide?.(pending, id);
      const mapping = topicMappings[id] || { articles: [], lessons: [], topics: [id], keywords: [] };
      const matches = (entry, explicitIds) => {
        if (explicitIds.includes(entry.id) || mapping.topics.includes(entry.topic)) return true;
        const overview = [entry.title, entry.summary, entry.question].filter(Boolean).join(' ').toLocaleLowerCase();
        return mapping.keywords.some(word => overview.includes(word.toLocaleLowerCase()));
      };
      const related = available.filter(entry => matches(entry, mapping.articles));
      const relatedLessons = lessons.filter(entry => matches(entry, mapping.lessons));
      articleTotal = related.length;
      lessonTotal = relatedLessons.length;
      addGroup(pending, '相关文章', related, articleCard);
      addGroup(pending, '相关课程', relatedLessons, lessonCard);
      if (!related.length && !relatedLessons.length) pending.append(make('p', 'topic-empty', '这个专题的内容正在补充，可以返回首页浏览其他主题。'));
    }
    sub.textContent = en()
      ? `${articleTotal} articles · ${lessonTotal} lessons`
      : `${articleTotal} 篇科普文章 · ${lessonTotal} 节互动课程`;
    content.append(pending);
    topicView.append(content);
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', () => {
    renderTopic();
    requestAnimationFrame(syncRailVisibility);
  });
  window.AGE_STAGE?.onChange(renderTopic);
  window.addEventListener('zhixing:localechange', renderTopic);
  renderTopic();
  syncRailVisibility();
  requestAnimationFrame(syncRailVisibility);
})();
