{{--
    Block: catalog. Tutti i prodotti sono renderizzati da Blade; il filtro per categoria e
    la ricerca per nome sono client-side (jQuery, modules/catalog.js): mostrano/nascondono le card.
--}}
<section id="catalogo" class="catalog section container" aria-labelledby="catalogo-title">
    <div class="section-head">
        <p class="section-head__eyebrow">Catalogo</p>
        <h2 id="catalogo-title" class="section-head__title section-head__title--lg">Test e corsi per ogni ambito</h2>
        <p class="section-head__lead">
            Strumenti validati su campioni italiani e percorsi formativi tenuti da esperti. Filtra per area di
            interesse o cerca per nome.
        </p>
    </div>

    <div class="catalog__toolbar">
        <div class="filter" role="group" aria-label="Filtra per categoria">
            <ul class="filter__list">
                @foreach ([['id' => 'tutti', 'label' => 'Tutti'], ...$categories->map(fn ($c) => ['id' => $c->id, 'label' => $c->label])->all()] as $option)
                    <li>
                        <button type="button" @class(['filter__pill', 'js-filter', 'filter__pill--active' => $option['id'] === 'tutti'])
                                data-category="{{ $option['id'] }}" data-label="{{ $option['label'] }}"
                                aria-pressed="{{ $option['id'] === 'tutti' ? 'true' : 'false' }}">
                            {{ $option['label'] }}
                            <span class="filter__count js-filter-count">{{ $counts[$option['id']] ?? 0 }}</span>
                        </button>
                    </li>
                @endforeach
            </ul>
        </div>

        <div class="catalog__summary">
            <p class="js-catalog-summary" aria-live="polite" aria-atomic="true">
                <strong class="catalog__summary-count">{{ $products->count() }}</strong> prodotti
            </p>
            <button type="button" class="catalog__chip js-search-chip" hidden>
                Ricerca: <span class="js-search-chip-text"></span>
                <x-icon name="close" :size="14" />
                <span class="u-sr-only">– rimuovi</span>
            </button>
        </div>
    </div>

    <ul class="catalog__grid js-catalog-grid">
        @foreach ($products as $product)
            <li class="catalog__item js-catalog-item" data-category="{{ $product->category }}" data-name="{{ $product->name }}">
                <x-product-card :product="$product" :category-label="$categories->firstWhere('id', $product->category)?->label" :eager="$loop->index < 3" />
            </li>
        @endforeach
    </ul>

    <div class="empty-state js-empty-state" hidden>
        <span class="empty-state__icon"><x-icon name="search" :size="26" /></span>
        <h3 class="empty-state__title">Nessun risultato trovato</h3>
        <p class="empty-state__text js-empty-text"></p>
        <x-button variant="secondary" class="js-catalog-reset">Azzera filtri</x-button>
    </div>
</section>
