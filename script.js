const button = document.querySelector('.share-button'),
      interchange = document.querySelector('.article__interchange'),
      sharePanel = document.getElementById('share-panel');

button.addEventListener('click', () => {
  interchange.classList.toggle('show')

  const show = interchange.classList.contains('show')

  sharePanel.setAttribute('aria-hidden', !show)
  button.setAttribute('aria-expanded', show)
})