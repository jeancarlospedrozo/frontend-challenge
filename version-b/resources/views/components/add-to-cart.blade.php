{{-- Il feedback "Aggiunto" è gestito da jQuery (modules/cart.js). --}}
@props(['product', 'size' => 'md'])
<x-button :size="$size" {{ $attributes->class(['js-add-to-cart']) }}
          data-product-id="{{ $product->id }}" aria-label="Aggiungi al carrello: {{ $product->name }}">
    <span class="btn__state btn__state--idle"><x-icon name="cart" :size="18" />Aggiungi al carrello</span>
    <span class="btn__state btn__state--done"><x-icon name="check" :size="18" />Aggiunto</span>
</x-button>
