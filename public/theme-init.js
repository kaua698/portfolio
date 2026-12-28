// Aplica o tema antes de a página aparecer (chave e cores iguais às de src/lib/theme.ts)
(function () {
  var t = null;
  try {
    t = localStorage.getItem('kaua:theme');
  } catch (e) {
    // sem acesso ao armazenamento: segue o sistema
  }
  if (t === 'light' || t === 'dark') {
    document.documentElement.dataset.theme = t;
    document.querySelector('meta[name="color-scheme"]').content = t;
  } else {
    t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelector('meta[name="theme-color"]').content = t === 'dark' ? '#050505' : '#f5f3f0';
})();
