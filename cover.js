const copy = {
  zh: {
    nav: '个人介绍', about: '关于我', interests: '研究兴趣', home: '返回首页',
    line1: '我在上海交通大学学习智能感知工程，', line2: '关注计算机视觉与机器人感知。',
    intro: '我正在学习计算机视觉，想了解机器人怎样从图像中判断远近，换个视角后又如何认出同一个物体。课余我喜欢带着相机出门。',
    education: '教育背景', school: '上海交通大学', major: '智能感知工程',
    hobbies: '兴趣爱好', hobbyList: '摄影、音乐、篮球、旅行',
    interestsIntro: '我想了解机器人如何通过相机感知周围的环境。',
    interestsBody: '一幅平面的图像里，哪些线索能帮助机器判断远近？换个视角后，它又如何认出同一件物体？这些是我在学习计算机视觉时感兴趣的问题。',
    close: '关闭'
  },
  en: {
    nav: 'Profile', about: 'About', interests: 'Research interests', home: 'Back to top',
    line1: 'I study Intelligent Perception Engineering at Shanghai Jiao Tong University,',
    line2: 'with an interest in computer vision and robot perception.',
    intro: 'I’m studying computer vision. I’m curious how robots judge distance and recognize objects from different angles. In my free time, I like to take my camera on walks.',
    education: 'Education', school: 'Shanghai Jiao Tong University', major: 'Intelligent Perception Engineering',
    hobbies: 'Hobbies', hobbyList: 'Photography, music, basketball and travel',
    interestsIntro: 'I’m interested in how robots use cameras to make sense of their surroundings.',
    interestsBody: 'What clues in a flat image help a machine judge distance? How can it recognize the same object from a different angle? These questions guide my study of computer vision.',
    close: 'Close'
  }
};

const root = document.documentElement;
const find = selector => document.querySelector(selector);
const each = (selector, callback) => document.querySelectorAll(selector).forEach(callback);
const panel = find('dialog');
const scenes = [
  'cook', 'a1', 'a2', 'a3', 'a4', 'a5',
  'patagonia', 'b1', 'b2', 'b3', 'b4', 'b5'
];
const lastCoverKey = 'yichen.lastCover';
let words = copy.zh;

function openingScene() {
  const requested = new URLSearchParams(location.search).get('cover');
  if (scenes.includes(requested)) return requested;

  let previous;
  try {
    previous = localStorage.getItem(lastCoverKey);
  } catch {
    // Storage may be disabled. All presets are still eligible.
  }
  const choices = scenes.filter(scene => scene !== previous);
  return choices.length ? choices[Math.floor(Math.random() * choices.length)] : scenes[0];
}

function showLandscape(scene) {
  const image = new Image();
  image.id = scene;
  image.className = 'landscape';
  image.alt = '';
  image.fetchPriority = 'high';
  image.onload = () => {
    image.classList.add('active');
    try {
      localStorage.setItem(lastCoverKey, scene);
    } catch {
      // Browsing without storage still works.
    }
  };
  image.onerror = () => {
    image.remove();
    if (scene !== 'patagonia') showLandscape('patagonia');
  };
  root.dataset.scene = scene;
  find('.scenery').append(image);
  image.src = 'assets/' + scene + '.webp';
}

function setLanguage(code) {
  words = copy[code];
  root.lang = code === 'zh' ? 'zh-CN' : 'en';
  document.title = code === 'zh' ? '王亦辰 · Leo Wang' : 'Leo Wang · 王亦辰';
  each('[data-text]', el => { el.textContent = words[el.dataset.text]; });
  each('[data-label]', el => el.setAttribute('aria-label', words[el.dataset.label]));
  each('[data-lang]', button => button.setAttribute('aria-pressed', button.dataset.lang === code));
}

function showPanel(key) {
  find('#panel-title').textContent = words[key];
  find('#lead').textContent = words[key + 'Intro'];
  find('#body').textContent = words[key + 'Body'];
  panel.showModal();
}

each('[data-panel]', button => button.onclick = () => showPanel(button.dataset.panel));
each('[data-lang]', button => button.onclick = () => setLanguage(button.dataset.lang));
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const box = panel.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) panel.close();
});

showLandscape(openingScene());
setLanguage('zh');
