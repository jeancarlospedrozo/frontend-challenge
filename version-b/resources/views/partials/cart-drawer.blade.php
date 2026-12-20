{{--
    Carrello laterale. Gli articoli li disegna jQuery (modules/cart.js) a partire da
    #cart-data (JSON) e dal template #cart-item-template; il markup resta qui in Blade.
--}}
<script type="application/json" id="cart-data">@json(['products' => $cartCatalog, 'freeShipping' => config('site.free_shipping_threshold')])</script>

<p class="u-sr-only js-cart-announcer" aria-live="polite"></p>

<dialog id="cart" class="dialog dialog--drawer cart js-dialog" aria-labelledby="cart-title">
    <div class="cart__panel">
        <header class="cart__header">
            <h2 id="cart-title" class="cart__title">Il tuo carrello <span class="cart__title-count">(<span class="js-cart-total-count">0</span>)</span></h2>
            <button type="button" class="dialog__close js-dialog-close" aria-label="Chiudi carrello">
                <x-icon name="close" />
            </button>
        </header>

        <div class="cart__empty js-cart-empty">
            <span class="cart__empty-icon"><x-icon name="cart" :size="28" /></span>
            <p class="cart__empty-title">Il carrello è vuoto</p>
            <p class="cart__empty-text">Esplora il catalogo e aggiungi test o corsi.</p>
            <x-button variant="secondary" class="js-dialog-close">Continua lo shopping</x-button>
        </div>

        <div class="cart__content js-cart-content" hidden>
            <div class="cart__shipping">
                <p class="cart__shipping-text js-cart-shipping"></p>
                <div class="cart__progress" aria-hidden="true"><div class="cart__progress-bar js-cart-progress"></div></div>
            </div>

            <ul class="cart__list js-cart-list"></ul>

            <footer class="cart__footer">
                <dl class="cart__totals">
                    <div class="cart__total-row cart__total-row--savings js-cart-savings-row" hidden>
                        <dt>Risparmio</dt>
                        <dd class="js-cart-savings"></dd>
                    </div>
                    <div class="cart__total-row cart__total-row--grand">
                        <dt>Totale</dt>
                        <dd class="cart__grand-total js-cart-subtotal"></dd>
                    </div>
                </dl>
                <x-button size="lg" class="btn--block"><x-icon name="lock" :size="18" />Procedi al checkout</x-button>
                <p class="cart__note">IVA inclusa · Pagamenti sicuri · Demo: checkout non attivo</p>
            </footer>
        </div>
    </div>
</dialog>

<template id="cart-item-template">
    <li class="cart-item">
        <div class="cart-item__media"><img class="cart-item__image" src="" alt="" width="80" height="80" loading="lazy"></div>
        <div class="cart-item__body">
            <div class="cart-item__top">
                <p class="cart-item__name"></p>
                <button type="button" class="cart-item__remove js-cart-remove"><x-icon name="trash" :size="16" /></button>
            </div>
            <p class="cart-item__format"></p>
            <div class="cart-item__bottom">
                <div class="qty" role="group">
                    <button type="button" class="qty__btn js-cart-dec" aria-label="Diminuisci quantità"><x-icon name="minus" :size="14" /></button>
                    <span class="qty__value"></span>
                    <button type="button" class="qty__btn js-cart-inc" aria-label="Aumenta quantità"><x-icon name="plus" :size="14" /></button>
                </div>
                <p class="cart-item__total"></p>
            </div>
        </div>
    </li>
</template>
