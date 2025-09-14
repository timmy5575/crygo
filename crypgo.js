document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.slid');
  const speed = 2000; // time between moves
  const animDuration = 500; // matching CSS transition

  setInterval(() => {
    const first = container.firstElementChild;
    first.style.transform = `translateX(-${first.offsetWidth + parseFloat(getComputedStyle(first).marginRight)}px)`;
    
    setTimeout(() => {
      container.appendChild(first);
      first.style.transition = 'none';
      first.style.transform = 'none';
      
      // force a reflow to re-enable transition
      void first.offsetWidth;
      first.style.transition = `transform ${animDuration}ms ease`;
    }, animDuration);
  }, speed);
});
