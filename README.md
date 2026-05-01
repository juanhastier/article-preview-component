# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Article preview component solution](#frontend-mentor---article-preview-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
  - [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![Desktop](./desktop-screenshot.png)
![Mobile](./mobile-screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/juanhastier/article-preview-component)
- Live Site URL: [Article preview component](https://juanhastier.github.io/article-preview-component)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Media Querys
- Transitions

### What I learned

Although I slightly modified the spacing of the original design, I decided to use CSS transitions on the transform, visibility, and opacity properties, which are lightweight and efficient for animation.

Implementing the interactive footer was the most challenging part: making the share panel appear with a smooth transition from the bottom of the container, filling the entire width of the footer without affecting the button's fixed position. This required a thorough understanding of the stacking context with `position: relative` in the footer, `position: absolute` in the panel, and the use of `transform: translateY()` for animation. It also required correctly coordinating the visibility and opacity states to ensure a smooth and accessible transition without breaking the responsive design.

```html
<footer class="article__footer">
  <div class="article__interchange">
    <div class="author">...</div>
    <div id="share-panel" class="share-panel" aria-hidden="true">...</div>
  </div>
  <button type="button" class="share-button" aria-label="Share this article">...</button>
</footer>
```
```css
.article__footer {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.share-panel {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
  opacity: 0;
  visibility: hidden;
  transition: transform 0.3s, opacity 0.3s, visibility 0.3s;
}

.article__interchange.show .share-panel {
  transform: translateY(0);
  opacity: 1;
  visibility: visible;
}
```
```js
const button = document.querySelector('.share-button'),
      interchange = document.querySelector('.article__interchange'),
      sharePanel = document.getElementById('share-panel');

button.addEventListener('click', () => {
  interchange.classList.toggle('show')

  const show = interchange.classList.contains('show')

  sharePanel.setAttribute('aria-hidden', !show)
  button.setAttribute('aria-expanded', show)
})
```

### Continued development

For now, I would like to continue my learning path at Frontend Mentor and thus solve increasingly complex challenges.

### Useful resources

- [MDN](https://developer.mozilla.org/) - I really enjoyed studying on MDN, and I will continue to use it in the future.
- [CSS Tricks: CSS Flexbox Layout Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - This is an amazing article which helped me finally understand flexbox layout. I'd recommend it to anyone still learning this concept.
- [CSS Tricks: CSS Grid Layout Guide](https://css-tricks.com/complete-guide-css-grid-layout/) - This is an amazing article which helped me finally understand grid layout. I'd recommend it to anyone still learning this concept.

## Author

- Frontend Mentor - [@juanhastier](https://www.frontendmentor.io/profile/juanhastier)
