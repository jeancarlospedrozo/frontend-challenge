import $ from 'jquery';

/**
 * Wrapper sui <dialog> nativi: showModal() gestisce focus trap, Esc e inert
 * del resto della pagina. Qui aggiungiamo blocco dello scroll, chiusura
 * cliccando sullo sfondo e ritorno del focus all'elemento che l'ha aperto.
 */
const openers = new WeakMap();

export function openDialog(dialog, opener = document.activeElement) {
  if (!dialog || dialog.open) return;
  openers.set(dialog, opener);
  dialog.showModal();
  $('html').addClass('is-locked');
}

export function closeDialog(dialog) {
  if (dialog && dialog.open) dialog.close();
}

export function initDialogs() {
  $('.js-dialog')
    .on('close', function onClose() {
      $('html').removeClass('is-locked');
      const opener = openers.get(this);
      if (opener && document.contains(opener)) opener.focus();
      $(this).trigger('dialog:closed');
    })
    .on('click', function onBackdrop(e) {
      // Il click sul ::backdrop ha come target il dialog stesso.
      if (e.target === this) closeDialog(this);
    })
    .on('click', '.js-dialog-close', function onClose() {
      closeDialog($(this).closest('dialog')[0]);
    });
}
