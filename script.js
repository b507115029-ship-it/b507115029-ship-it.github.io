const translations = {
  zh: { navAbout:'關於我', navWork:'事蹟', navContact:'聯絡', themeDark:'深色', themeLight:'淺色', available:'AVAILABLE FOR NEW IDEAS', heroLine1:'把複雜的事，', heroLine2:'變得有感。', heroIntro:'我是劉亞睿，就讀於北醫公衛，喜歡用設計、資料與影像探索健康議題。相信每個像素，都能讓世界更靠近一點。', startConversation:'開始聊聊', aboutTitle:'在理性與<br><span>想像之間</span>工作。', aboutBody:'我的專長是把模糊的需求，整理成清楚、好用，還有一點令人驚喜的體驗。從公共衛生到互動原型，我喜歡在不同領域之間搭橋。', aboutBodyTwo:'目前以台北為基地，關注健康、城市與人之間的關係，和世界各地的團隊一起創造值得被記住的數位片段。', statYears:'年創作經驗', statProjects:'個完成專案', statAwards:'項設計獎項', statCuriosity:'好奇心', highlightsTitle:'一路走來的<br><em>一些足跡。</em>', eventOneTitle:'城市資料實驗室', eventOneBody:'與地方創生團隊共創互動地圖，讓 12,000 筆城市資料重新被看見。', eventTwoTitle:'Awwwards Honorable Mention', eventTwoBody:'以「光的記憶」互動敘事網站，獲得國際數位設計獎肯定。', eventThreeTitle:'成立 Studio 17', eventThreeBody:'開始和一群相信好設計能改變日常的人，一起做事。', contactTitle:'有個想法？<br><em>我想聽聽。</em>', contactBody:'不論是一個剛萌芽的念頭，或是一項需要重新思考的挑戰，歡迎寫信給我.' },
  en: { navAbout:'About', navWork:'Highlights', navContact:'Contact', themeDark:'Dark', themeLight:'Light', available:'AVAILABLE FOR NEW IDEAS', heroLine1:'Make the complex,', heroLine2:'feel human.', heroIntro:'I am Rena Liu, a public health student at Taipei Medical University who explores health topics through design, data, and moving image. I believe every pixel can bring the world a little closer.', startConversation:'Start a conversation', aboutTitle:'Working between<br><span>reason</span> and wonder.', aboutBody:'I turn fuzzy questions into clear, useful experiences with a little surprise. From public health to interactive prototypes, I love building bridges between disciplines.', aboutBodyTwo:'Based in Taipei, I care about the relationship between health, cities, and people, collaborating with teams around the world to create digital moments worth remembering.', statYears:'years creating', statProjects:'projects shipped', statAwards:'design awards', statCuriosity:'curiosity', highlightsTitle:'A few<br><em>milestones.</em>', eventOneTitle:'Urban Data Lab', eventOneBody:'Co-created an interactive map with a placemaking team, bringing 12,000 city data points back into view.', eventTwoTitle:'Awwwards Honorable Mention', eventTwoBody:'An interactive narrative about the memory of light, recognized by an international digital design award.', eventThreeTitle:'Founded Studio 17', eventThreeBody:'Started making things with people who believe good design can change an ordinary day.', contactTitle:'Have an idea?<br><em>Let’s hear it.</em>', contactBody:'Whether it is a first spark of an idea or a challenge that needs a fresh perspective, drop me a line.' }
};

let currentLanguage = localStorage.getItem('yuan-language') || 'zh';
let currentTheme = localStorage.getItem('yuan-theme') || 'dark';
const languageToggle = document.querySelector('#languageToggle');
const themeToggle = document.querySelector('#themeToggle');

function updateLanguage() {
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  localStorage.setItem('yuan-language', currentLanguage);
}

function updateTheme() {
  document.documentElement.dataset.theme = currentTheme;
  const isDark = currentTheme === 'dark';
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☼' : '☾';
  themeToggle.querySelector('.theme-label').textContent = translations[currentLanguage][isDark ? 'themeDark' : 'themeLight'];
  localStorage.setItem('yuan-theme', currentTheme);
}

languageToggle.addEventListener('click', () => { currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh'; updateLanguage(); });
themeToggle.addEventListener('click', () => { currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; updateTheme(); });

updateLanguage();
updateTheme();

if (window.gsap) {
  gsap.from('.site-header', { y: -80, opacity: 0, duration: 1, ease: 'power4.out' });
  gsap.from('.reveal-item', { y: 32, opacity: 0, duration: 1.1, stagger: 0.12, delay: 0.25, ease: 'power4.out' });
  gsap.to('.orbital-one', { rotation: 335, duration: 20, repeat: -1, ease: 'none' });
  gsap.to('.orbital-two', { rotation: -305, duration: 27, repeat: -1, ease: 'none' });
  gsap.utils.toArray('.timeline-item, .stats-row div, .contact-side').forEach((element) => {
    gsap.from(element, { y: 35, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: undefined, immediateRender: false,
      onStart() { element.classList.add('is-visible'); } });
  });
}

const cursorGlow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  if (cursorGlow) { cursorGlow.style.left = `${event.clientX}px`; cursorGlow.style.top = `${event.clientY}px`; }
});
