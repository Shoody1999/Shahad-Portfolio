function toggleLang() {
  const ar = document.querySelectorAll('.lang.ar');
  const en = document.querySelectorAll('.lang.en');
  const html = document.documentElement;

  ar.forEach(el => el.classList.toggle('fade'));
  en.forEach(el => el.classList.toggle('fade'));

  setTimeout(() => {
    ar.forEach(el => el.style.display =
      el.style.display === 'none' ? 'block' : 'none'
    );
    en.forEach(el => el.style.display =
      el.style.display === 'block' ? 'none' : 'block'
    );

    html.dir = html.dir === 'rtl' ? 'ltr' : 'rtl';
    html.lang = html.lang === 'ar' ? 'en' : 'ar';

    ar.forEach(el => el.classList.toggle('fade'));
    en.forEach(el => el.classList.toggle('fade'));
  }, 250);
}