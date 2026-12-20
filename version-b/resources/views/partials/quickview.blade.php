{{--
    Scheda rapida ("Scopri di più"). Un solo <dialog>; il contenuto di ogni prodotto è
    pre-renderizzato da Blade in un <template> e jQuery lo copia dentro al momento dell'apertura.
--}}
<dialog id="quickview" class="dialog dialog--center js-dialog" aria-labelledby="quickview-title">
    <div class="js-quickview-body"></div>
</dialog>

@foreach ($products as $product)
    <template id="quickview-{{ $product->id }}">
        <div class="quickview">
            <div class="quickview__media">
                <img class="quickview__image" src="{{ $product->imageUrl(800) }}" alt="{{ $product->imageAlt }}" width="800" height="600">
                <x-format-badge :format="$product->format" class="quickview__format" />
            </div>
            <div class="quickview__body">
                <div class="quickview__top">
                    <p class="quickview__category">{{ $categories->firstWhere('id', $product->category)?->label }}</p>
                    <button type="button" class="dialog__close js-dialog-close" aria-label="Chiudi dettagli">
                        <x-icon name="close" />
                    </button>
                </div>
                <h2 id="quickview-title" class="quickview__title">{{ $product->name }}</h2>
                <p class="quickview__description">{{ $product->description }}</p>
                <x-product-meta :product="$product" />
                @if ($product->isTest())
                    <div class="quickview__level">
                        <x-level-badge :level="$product->level" />
                        <p class="quickview__level-text">{{ config("site.levels.{$product->level}") }}.</p>
                    </div>
                @endif
                <div class="quickview__footer">
                    <x-price-tag :product="$product" size="lg" />
                    <x-add-to-cart :product="$product" size="lg" class="btn--block" />
                </div>
            </div>
        </div>
    </template>
@endforeach
