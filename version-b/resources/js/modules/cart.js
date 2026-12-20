import $ from 'jquery';
import { formatPrice } from './format';
import { openDialog } from './dialog';

/**
 * Carrello lato client persistito in localStorage e sincronizzato tra schede.
 * I dati dei prodotti arrivano da #cart-data (JSON generato da Blade).
 */
const STORAGE_KEY = 'gp-cart-v1';

let catalog = {};
let freeShipping = 50;
let lines = [];

function load() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    lines = Array.isArray(parsed)
      ? parsed.filter((l) => l && typeof l.id === 'string' && catalog[l.id] && Number.isInteger(l.quantity) && l.quantity > 0)
      : [];
  } catch (e) {
    lines = [];
  }
}

function save() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch (e) {
    /* storage non disponibile: il carrello resta in memoria */
  }
}

function add(id) {
  const line = lines.find((l) => l.id === id);
  if (line) line.quantity += 1;
  else lines.push({ id, quantity: 1 });
  save();
  render();
}

function setQuantity(id, quantity) {
  lines = quantity <= 0
    ? lines.filter((l) => l.id !== id)
    : lines.map((l) => (l.id === id ? { ...l, quantity } : l));
  save();
  render();
}

function totals() {
  return lines.reduce(
    (acc, { id, quantity }) => {
      const p = catalog[id];
      acc.count += quantity;
      acc.subtotal += p.finalPrice * quantity;
      acc.savings += (p.price - p.finalPrice) * quantity;
      return acc;
    },
    { count: 0, subtotal: 0, savings: 0 },
  );
}

function renderItem(template, { id, quantity }) {
  const p = catalog[id];
  const $li = $(template.content.cloneNode(true)).children().first();
  $li.attr('data-product-id', id);
  $li.find('.cart-item__image').attr('src', p.image);
  $li.find('.cart-item__name').text(p.name);
  $li.find('.cart-item__format').text(p.format);
  $li.find('.js-cart-remove').attr('aria-label', `Rimuovi ${p.name}`);
  $li.find('.qty').attr('aria-label', `Quantità di ${p.name}`);
  $li.find('.qty__value').text(quantity);
  $li.find('.cart-item__total').text(formatPrice(p.finalPrice * quantity));
  return $li;
}

function render() {
  const { count, subtotal, savings } = totals();

  // Badge nell'header (con animazione "pop" a ogni variazione).
  const $badge = $('.js-cart-count');
  const label = count > 99 ? '99+' : String(count);
  if (count > 0 && $badge.text() !== label) {
    $badge.removeClass('cart-button__count--pop');
    void $badge[0].offsetWidth;
    $badge.addClass('cart-button__count--pop');
  }
  $badge.text(label).prop('hidden', count === 0);
  $('.js-cart-open').attr(
    'aria-label',
    count > 0 ? `Carrello, ${count} ${count === 1 ? 'articolo' : 'articoli'}` : 'Carrello, vuoto',
  );

  // Drawer.
  $('.js-cart-total-count').text(count);
  $('.js-cart-empty').prop('hidden', count > 0);
  $('.js-cart-content').prop('hidden', count === 0);
  if (count === 0) {
    // Se il focus era su un articolo appena rimosso, lo spostiamo sul pulsante di chiusura.
    if ($(document.activeElement).closest('.js-cart-content').length) {
      $('#cart .js-dialog-close').first().trigger('focus');
    }
    return;
  }

  const missing = Math.max(0, freeShipping - subtotal);
  const $shipping = $('.js-cart-shipping').empty();
  if (missing > 0) {
    $shipping.append('Ti mancano ', $('<strong>').text(formatPrice(missing)), ' per la spedizione gratuita.');
  } else {
    $shipping.append($('<strong class="cart__shipping-ok">').text('Hai diritto alla spedizione gratuita!'));
  }
  $('.js-cart-progress').css('width', `${Math.min(100, (subtotal / freeShipping) * 100)}%`);

  const template = document.getElementById('cart-item-template');
  const $list = $('.js-cart-list');
  // Conserviamo il focus sul pulsante +/− anche dopo il ri-render.
  const focused = document.activeElement;
  const focusId = $(focused).closest('.cart-item').data('product-id');
  const focusClass = ['js-cart-inc', 'js-cart-dec', 'js-cart-remove'].find((c) => $(focused).hasClass(c));
  $list.empty().append(lines.map((line) => renderItem(template, line)));
  if (focusId && focusClass) {
    const $target = $list.find(`[data-product-id="${focusId}"] .${focusClass}`);
    ($target.length ? $target : $list.closest('dialog').find('.js-dialog-close').first()).trigger('focus');
  }

  $('.js-cart-savings-row').prop('hidden', savings <= 0);
  $('.js-cart-savings').text(`−${formatPrice(savings)}`);
  $('.js-cart-subtotal').text(formatPrice(subtotal));
}

export function initCart() {
  const data = document.getElementById('cart-data');
  if (!data) return;
  ({ products: catalog, freeShipping } = JSON.parse(data.textContent));
  load();
  render();

  const dialog = document.getElementById('cart');
  $('.js-cart-open').on('click', function onOpen() {
    openDialog(dialog, this);
  });

  // Delegato: funziona anche per i pulsanti dentro la scheda rapida.
  $(document).on('click', '.js-add-to-cart', function onAdd() {
    const $btn = $(this);
    const id = String($btn.data('product-id'));
    add(id);
    $('.js-cart-announcer').text(`${catalog[id].name} aggiunto al carrello.`);
    $btn.addClass('btn--added');
    clearTimeout($btn.data('timer'));
    $btn.data('timer', setTimeout(() => $btn.removeClass('btn--added'), 1600));
  });

  $(dialog)
    .on('click', '.js-cart-inc, .js-cart-dec', function onQty() {
      const id = String($(this).closest('.cart-item').data('product-id'));
      const line = lines.find((l) => l.id === id);
      if (line) setQuantity(id, line.quantity + ($(this).hasClass('js-cart-inc') ? 1 : -1));
    })
    .on('click', '.js-cart-remove', function onRemove() {
      setQuantity(String($(this).closest('.cart-item').data('product-id')), 0);
    });

  // Sincronizzazione tra schede del browser.
  $(window).on('storage', (e) => {
    if (e.originalEvent.key === STORAGE_KEY) {
      load();
      render();
    }
  });
}
