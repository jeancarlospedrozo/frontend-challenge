{{-- Block: product-card --}}
@props(['product', 'categoryLabel', 'eager' => false])
<article class="product-card" aria-labelledby="title-{{ $product->id }}">
    <div class="product-card__media">
        <img class="product-card__image"
             src="{{ $product->imageUrl(800) }}"
             srcset="{{ $product->imageSrcset() }}"
             sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
             alt="{{ $product->imageAlt }}" width="800" height="500"
             loading="{{ $eager ? 'eager' : 'lazy' }}" decoding="async"
             @if ($eager) fetchpriority="high" @endif>
        <x-format-badge :format="$product->format" class="product-card__format" />
        <div class="product-card__flags">
            @if ($product->isNew)
                <span class="product-card__flag product-card__flag--new">Novità</span>
            @endif
            @if ($product->hasDiscount())
                <span class="product-card__flag product-card__flag--sale">−{{ $product->discountPercent() }}%</span>
            @endif
        </div>
    </div>

    <div class="product-card__body">
        <div class="product-card__heading">
            <div class="product-card__tags">
                <p class="product-card__category">{{ $categoryLabel }}</p>
                @if ($product->isTest())
                    <x-level-badge :level="$product->level" />
                @endif
            </div>
            <h3 id="title-{{ $product->id }}" class="product-card__title">{{ $product->name }}</h3>
        </div>

        <x-product-meta :product="$product" />

        <div class="product-card__footer">
            <x-price-tag :product="$product" />
            <div class="product-card__actions">
                <x-add-to-cart :product="$product" />
                <button type="button" class="product-card__more js-quickview"
                        data-product-id="{{ $product->id }}" aria-haspopup="dialog"
                        aria-label="Scopri di più: {{ $product->name }}">Scopri di più</button>
            </div>
        </div>
    </div>
</article>
