import $ from 'jquery';
import { normalize } from './format';
import { scrollToCatalog } from './scroll';

/**
 * Filtro per categoria + ricerca per nome, combinabili e senza ricaricare la pagina.
 * Le card sono già nel DOM (Blade): qui si decide solo quali mostrare.
 */
const state = { query: '', category: 'tutti' };

let $items;
let $inputs;

function matchesQuery($item, q) {
  return q === '' || normalize($item.data('name')).includes(q);
}

function render() {
  const q = normalize(state.query);
  const trimmed = state.query.trim();
  const counts = { tutti: 0 };
  let visible = 0;

  $items.each(function each() {
    const $item = $(this);
    const category = $item.data('category');
    const byQuery = matchesQuery($item, q);
    if (byQuery) {
      counts.tutti += 1;
      counts[category] = (counts[category] || 0) + 1;
    }
    const show = byQuery && (state.category === 'tutti' || state.category === category);
    const wasHidden = $item.prop('hidden');
    $item.prop('hidden', !show);
    if (show) {
      // Riavvia l'animazione d'ingresso solo per le card che ricompaiono / cambiano posizione.
      $item.css('animation-delay', `${Math.min(visible, 6) * 40}ms`);
      if (wasHidden || $item.data('order') !== visible) {
        $item.removeClass('u-fade-up');
        void this.offsetWidth; // forza il reflow per ripartire da capo
        $item.addClass('u-fade-up');
      }
      $item.data('order', visible);
      visible += 1;
    }
  });

  // Pill: stato attivo e conteggi (riflettono la ricerca attiva).
  $('.js-filter').each(function each() {
    const $btn = $(this);
    const id = $btn.data('category');
    const active = id === state.category;
    $btn.toggleClass('filter__pill--active', active).attr('aria-pressed', String(active));
    $btn.find('.js-filter-count').text(counts[id] || 0);
  });

  // Riepilogo risultati (regione aria-live).
  const activeLabel = state.category === 'tutti' ? '' : $(`.js-filter[data-category="${state.category}"]`).data('label');
  const $summary = $('.js-catalog-summary').empty();
  $summary.append($('<strong class="catalog__summary-count">').text(visible));
  let text = ` ${visible === 1 ? 'prodotto' : 'prodotti'}`;
  if (activeLabel) text += ` in «${activeLabel}»`;
  if (trimmed) text += ` per «${trimmed}»`;
  $summary.append(document.createTextNode(text));

  $('.js-search-chip').prop('hidden', !trimmed);
  $('.js-search-chip-text').text(trimmed);

  // Stato vuoto.
  $('.js-catalog-grid').prop('hidden', visible === 0);
  $('.js-empty-state').prop('hidden', visible > 0);
  $('.js-empty-text').text(
    trimmed
      ? `Nessun prodotto corrisponde a «${trimmed}» in questa categoria. Prova con un altro termine o azzera i filtri.`
      : 'Non ci sono prodotti in questa categoria al momento.',
  );

  // Ricerca: i due input (desktop e mobile) restano allineati.
  $inputs.each(function each() {
    if (this.value !== state.query) this.value = state.query;
  });
  $('.js-search-clear').prop('hidden', state.query === '');
}

export function setQuery(value) {
  state.query = value;
  render();
}

export function setCategory(category) {
  state.category = category;
  render();
}

export function initCatalog() {
  $items = $('.js-catalog-item');
  $inputs = $('.js-search-input');
  if (!$items.length) return;

  $(document).on('click', '.js-filter', function onFilter() {
    setCategory($(this).data('category'));
  });

  $inputs
    .on('input', function onInput() {
      const wasEmpty = state.query.trim() === '';
      setQuery(this.value);
      if (wasEmpty && state.query.trim() !== '') scrollToCatalog({ onlyIfHidden: true });
    })
    .on('keydown', function onKey(e) {
      if (e.key === 'Escape' && this.value) {
        e.preventDefault();
        setQuery('');
      }
    });

  $('.js-search-form').on('submit', (e) => {
    e.preventDefault();
    scrollToCatalog();
  });

  $('.js-search-clear').on('click', function onClear() {
    setQuery('');
    $(this).siblings('.js-search-input').trigger('focus');
  });

  $('.js-search-chip').on('click', () => setQuery(''));

  $('.js-catalog-reset').on('click', () => {
    state.query = '';
    setCategory('tutti');
  });

  // "Vedi i corsi in partenza" (sezione Formazione).
  $('.js-show-category').on('click', function onShow() {
    state.query = '';
    setCategory($(this).data('category'));
    scrollToCatalog();
  });

  render();
}
