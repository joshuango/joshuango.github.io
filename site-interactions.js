document.addEventListener('contextmenu', event => event.preventDefault(), true);
document.addEventListener('dragstart', event => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
}, true);
const photoStyle = document.createElement('style');
photoStyle.textContent = 'img { -webkit-touch-callout:none; -webkit-user-drag:none; user-select:none; }';
document.head.append(photoStyle);
