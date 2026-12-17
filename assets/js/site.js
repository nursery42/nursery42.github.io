const root = document.documentElement;
if (params.get('photo') === '0') document.querySelector('.portrait')?.remove();
const originLink = document.querySelector('.source');
[originLink.textContent, originLink.href] = layouts[theme];
const nav = document.querySelector('nav');
// G places the contact section beside the introduction instead of in the profile.
if (theme === 'luo') {
  const contact = document.querySelector('#contact');
  document.querySelector('.intro').after(contact);
  const link = document.createElement('a');
  link.href = '#contact';
  for (const label of contact.querySelectorAll('h2 span')) link.append(label.cloneNode(true));
  nav.querySelector('a[href="#about"]').after(link);
}
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('.masthead');
const menu = document.querySelector('.menu');
const language = document.querySelector('.language');
const isChinese = () => root.lang === 'zh-CN';

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', event => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));

function barHeight() {
  return getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
}

function updateNavigation() {
  const threshold = barHeight() + 70;
  const atEnd = scrollY + innerHeight >= root.scrollHeight - 3;
  let current = Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold));
  if (atEnd) {
    // On tall screens more than one target may share the last scroll position.
    const target = links.findIndex(link => link.hash === (location.hash === '#meituan' ? '#experience' : location.hash));
    current = target >= 0 && sections[target].getBoundingClientRect().top >= barHeight()
      ? target : sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
// A web font finishing after fragment navigation can change the page height.
window.addEventListener('load', async () => {
  const target = document.getElementById(location.hash.slice(1));
  await document.fonts.ready;
  if (target && target.id === location.hash.slice(1) && target.closest('main')) {
    target.scrollIntoView({ behavior: 'instant' });
  }
  updateNavigation();
});

function localize() {
  const titles = document.querySelector('title').dataset;
  document.title = isChinese() ? titles.zh : titles.en;
  nav.setAttribute('aria-label', isChinese() ? '主要导航' : 'Main');
}

language.addEventListener('click', () => {
  // Keep the same paper or section in view when translated text reflows.
  const items = [...document.querySelectorAll('#about, .content > section, article')];
  const anchor = items.findLast(item => item.getBoundingClientRect().top < barHeight() + 30);
  const top = anchor?.getBoundingClientRect().top;
  const wasTop = scrollY < 3;
  const wasEnd = scrollY + innerHeight >= root.scrollHeight - 3;
  const target = document.getElementById(location.hash.slice(1));
  const nearTarget = target && target.getBoundingClientRect().top >= barHeight() - 1
    && target.getBoundingClientRect().top < (wasEnd ? innerHeight : barHeight() + 36);
  const keepPosition = () => {
    if (wasTop) window.scrollTo(0, 0);
    else if (nearTarget) target.scrollIntoView({ behavior: 'instant' });
    else if (wasEnd) window.scrollTo(0, root.scrollHeight);
    else if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' });
    updateNavigation();
  };
  const url = new URL(location.href);
  root.lang = isChinese() ? 'en' : 'zh-CN';
  if (isChinese()) url.searchParams.set('lang', 'zh');
  else url.searchParams.delete('lang');
  if (url.protocol !== 'file:') history.replaceState(null, '', url);
  localize();
  keepPosition();
});

for (const button of document.querySelectorAll('.resources button')) {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const opening = panel.hidden;
    for (const control of button.parentElement.querySelectorAll('button')) {
      control.setAttribute('aria-expanded', 'false');
      document.getElementById(control.getAttribute('aria-controls')).hidden = true;
    }
    panel.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
  });
}

for (const button of document.querySelectorAll('.copy')) {
  const original = button.querySelector('[aria-live]').cloneNode(true);
  let timer;
  button.addEventListener('click', async () => {
    const code = button.parentElement.querySelector('code');
    const label = button.querySelector('[aria-live]');

    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = isChinese() ? '已复制' : 'Copied';
    } catch {
      // Local previews and restricted browsers may block clipboard access.
      const range = document.createRange();
      range.selectNodeContents(code);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      label.textContent = isChinese() ? '已选中，请复制' : 'Selected for copying';
    }
    timer = setTimeout(() => label.replaceChildren(...original.cloneNode(true).childNodes), 2100);
  });
}

localize();
updateNavigation();
