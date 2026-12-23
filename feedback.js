(() => {
  const notice = document.createElement('div');
  notice.id = 'press-feedback';
  notice.setAttribute('popover', 'manual');
  notice.setAttribute('role', 'status');
  notice.setAttribute('aria-live', 'polite');
  notice.setAttribute('aria-atomic', 'true');
  document.body.append(notice);
  let timer;
  document.addEventListener('click', event => {
    const control = event.target instanceof Element ? event.target.closest('button, .button, input[type="checkbox"]') : null;
    if (!control || control.disabled || control.getAttribute('aria-disabled') === 'true') return;
    const label = control.getAttribute('aria-label') || control.textContent.trim() || 'Sélection';
    notice.textContent = '● Appui pris en compte : ' + label;
    clearTimeout(timer);
    notice.classList.add('visible');
    if (notice.showPopover) { try { notice.showPopover(); } catch {} }
    timer = setTimeout(() => {
      notice.classList.remove('visible');
      if (notice.hidePopover) { try { notice.hidePopover(); } catch {} }
    }, 1500);
  }, true);
})();
