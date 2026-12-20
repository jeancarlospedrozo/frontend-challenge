{{-- Block: price. Gerarchia: listino barrato + sconto, prezzo finale grande, nota IVA. --}}
@props(['product', 'size' => 'md'])
<div {{ $attributes->class(['price', 'price--lg' => $size === 'lg']) }}>
    @if ($product->hasDiscount())
        <span class="price__row">
            <span class="price__original"><span class="u-sr-only">Prezzo di listino: </span>{{ \App\Support\Format::price($product->price) }}</span>
            <span class="price__discount">−{{ $product->discountPercent() }}%</span>
        </span>
    @else
        <span class="price__label">Prezzo</span>
    @endif
    <span class="price__final">
        @if ($product->hasDiscount())<span class="u-sr-only">Prezzo scontato: </span>@endif{{ \App\Support\Format::price($product->finalPrice()) }}
    </span>
    <span class="price__vat">IVA inclusa</span>
</div>
