import $ from 'jquery';
import { openDialog } from './dialog';

/** "Scopri di più": copia nel <dialog> il template Blade del prodotto. */
export function initQuickView() {
  const dialog = document.getElementById('quickview');
  if (!dialog) return;
  const $body = $(dialog).find('.js-quickview-body');

  $(document).on('click', '.js-quickview', function onOpen() {
    const template = document.getElementById(`quickview-${$(this).data('product-id')}`);
    if (!template) return;
    $body.empty().append(template.content.cloneNode(true));
    openDialog(dialog, this);
  });

  $(dialog).on('dialog:closed', () => $body.empty());
}
