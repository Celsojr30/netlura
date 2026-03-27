document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.profiles .profile a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      const profile = link.closest('.profile');
      if (!profile) return;
      const nome = profile.querySelector('p')?.textContent?.trim() || '';
      const img = profile.querySelector('img')?.getAttribute('src') || '';
      if (nome && img) {
        localStorage.setItem('perfilAtivo', JSON.stringify({ nome, img }));
      }
    });
  });
});