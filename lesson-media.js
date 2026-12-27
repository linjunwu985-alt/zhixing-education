/* 课程素材目录：全部使用真实摄影作品，并保留作者与许可信息。 */
(() => {
  'use strict';
  const assets = {
    family: {url:'assets/home/pexels-8035978.jpg', alt:'母亲与孩子在家中交谈', source:'https://www.pexels.com/photo/mother-talking-to-her-son-8035978/', author:'Kampus Production', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'亲子沟通场景'},
    friends: {url:'assets/home/pexels-7267090.jpg', alt:'朋友在一起交流', source:'https://www.pexels.com/photo/happy-women-smiling-and-talking-at-home-7267090/', author:'Sarah Chai', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'日常交流场景'},
    accessible: {url:'assets/home/pexels-7698665.jpg', alt:'不同身体状况的朋友在一起', source:'https://www.pexels.com/photo/girl-in-wheelchair-talking-with-friend-7698665/', author:'Meruyert Gonullu', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'朋友相处场景'},
    period: {url:'assets/home/pexels-3958548.jpg', alt:'卫生巾用品与小花', source:'https://www.pexels.com/photo/close-up-of-sanitary-pad-3958548/', author:'Polina Zimmerman', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'月经用品示意'},
    classroom: {url:'assets/home/commons-sexual-health-lesson.jpg', alt:'乌干达学校的一节青春期教育课', source:'https://commons.wikimedia.org/wiki/File:An_ICS_volunteer_delivers_a_sexual_health_lesson.jpg', author:'International Citizen Service / Remi Bumstead', license:'CC BY 2.0', licenseUrl:'https://creativecommons.org/licenses/by/2.0/', note:'乌干达学校的青春期教育场景'},
    consultation: {url:'assets/home/pexels-6129681.jpg', alt:'医疗人员与来访者交流', source:'https://www.pexels.com/photo/doctor-talking-to-a-patient-6129681/', author:'RDNE Stock project', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'通用医疗交流示意，不代表图中人物的健康状况'},
    growth: {url:'assets/visuals/growth-sunrise.jpg', alt:'清晨阳光下站在草坡上的人', source:'https://www.pexels.com/photo/a-person-standing-on-a-hill-at-sunrise-11244480/', author:'Алексей Вечерин', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'成长与清晨意象'},
    privacy: {url:'assets/home/pexels-5554650.jpg', alt:'书桌上的笔记本与电脑', source:'https://www.pexels.com/photo/white-notebook-with-page-marker-and-pen-beside-a-laptop-5554650/', author:'Nataliya Vaitkevich', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'网络与信息隐私示意'},
    pills: {url:'assets/visuals/pills-blue.jpg', alt:'蓝色背景上的药片包装', source:'https://www.pexels.com/photo/empty-pack-of-pills-on-blue-surface-5995033/', author:'Maksim Goncharenok', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'医疗用品示意'},
    talk: {url:'assets/visuals/serious-talk.jpg', alt:'两位朋友在家中认真交谈', source:'https://www.pexels.com/photo/6134959/', author:'Kaboompics', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'沟通与边界情境'},
    hug: {url:'assets/visuals/hug-support.jpg', alt:'两位朋友相互依偎拥抱', source:'https://www.pexels.com/photo/6383197/', author:'Liza Summer', license:'Pexels License', licenseUrl:'https://www.pexels.com/license/', note:'陪伴与支持情境'}
  };
  window.LEARNING_PHOTOS = assets;
  // 情境漫画只解释互动场景，不作为解剖或医疗操作图。
  const scenes = [
    '照护者询问孩子并尊重停止', '成年人交流感受与边界', '保护网络隐私并向可信任的成人求助',
    '月经用品与日历', '医生和成年患者交流', '成年伴侣与医生讨论计划生育和安全套包装',
    '可信赖的成人在教室倾听孩子', '不同年龄和身体状况的人一起学习'
  ];
  const mediaByLesson = {
    'care-respect':'family', 'child-boundary':'hug', 'child-privacy':'privacy',
    'puberty-periods':'period', 'puberty-changes':'growth', 'online-pressure':'privacy',
    'consent-dialogue':'talk', 'protect-pregnancy-sti':'pills', 'urgent-care':'consultation',
    'adult-communication':'talk', 'adult-health-options':'consultation', 'accessible-support':'accessible',
    'adult-condom-steps':'pills', 'adult-first-intimacy':'hug',
    'age-lesson-preschool-boundaries':'family', 'age-lesson-primary-life':'growth', 'age-lesson-primary-respect':'classroom'
  };
  const topicPhoto = {'人际关系':'friends','理解性别':'accessible','健康与福祉技能':'classroom','人体与发育':'period'};
  const topicScenes = {'人际关系':1,'价值、权利与文化':7,'理解性别':7,'暴力与安全':2,'健康与福祉技能':6,'人体与发育':3,'性与性行为':1,'性与生殖健康':4};
  const topics = document.getElementById('topic-grid');
  function mountTopics() {
    if (!topics) return;
    topics.querySelectorAll('.topic-card').forEach(card => {
      if (card.dataset.mediaProcessed === 'true') return;
      const title = card.querySelector('.card-title');
      const index = topicScenes[title?.textContent];
      if (index === undefined) return;
      card.dataset.mediaProcessed = 'true';
      const figure = document.createElement('span'); figure.className = 'topic-media-preview';
      const photo = assets[topicPhoto[title?.textContent]];
      if (photo) { const img=document.createElement('img'); img.alt=photo.alt; img.loading='lazy'; img.decoding='async'; img.referrerPolicy='no-referrer'; img.onerror=()=>{img.hidden=true;figure.classList.add('media-unavailable');figure.textContent='图片暂时无法加载';}; img.src=photo.url; figure.append(img); }
      else { figure.textContent = '图片待补充'; figure.classList.add('media-unavailable'); }
      card.prepend(figure);
    });
  }
  mountTopics();
  if (topics && typeof MutationObserver !== 'undefined') new MutationObserver(mountTopics).observe(topics,{childList:true});
  const list = document.getElementById('teaching');
  if (!list) return;
  function mount() {
    list.querySelectorAll('.teaching-card').forEach(card => {
      if (card.dataset.mediaProcessed === 'true') return;
      card.dataset.mediaProcessed = 'true';
      const lessonId = card.dataset.lessonId || card.id.replace(/^lesson-/, '');
      const selection = mediaByLesson[lessonId];
      const media = assets[selection];
      const summary = card.querySelector('.teaching-summary');
      const body = card.querySelector('.teaching-body');
      if (!summary || !body) return;
      if (!media) {
        const pending = document.createElement('p');
        pending.className = 'lesson-media-credit';
        pending.textContent = '本课程的相关图片或视频尚待核验。';
        body.prepend(pending);
        return;
      }
      summary.classList.add('has-media');
      const figure = document.createElement('span');
      figure.className = 'lesson-media-preview';
      const credit = document.createElement('p'); credit.className = 'lesson-media-credit';
      const img = document.createElement('img');
      img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
      img.alt = media.alt;
      img.addEventListener('error', () => { img.hidden = true; figure.classList.add('media-unavailable'); figure.textContent = '图片暂时无法加载'; }, {once:true});
      figure.append(img); summary.append(figure); img.src = media.url;
      credit.append(document.createTextNode(`${media.note} · 图片：${media.author} · `));
      const source = document.createElement('a'); source.href=media.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent='原始图片';
      const license = document.createElement('a'); license.href=media.licenseUrl;license.target='_blank';license.rel='noopener noreferrer';license.textContent=media.license;
      credit.append(source,document.createTextNode(' · '),license);
      body.prepend(credit);
    });
  }
  mount();
  if (typeof MutationObserver !== 'undefined') new MutationObserver(mount).observe(list,{childList:true,subtree:true});
  else {
    window.AGE_STAGE?.onChange(() => { mount(); mountTopics(); });
    ['teaching-audience','teaching-topic'].forEach(id=>document.getElementById(id)?.addEventListener('change',mount));
  }
})();
