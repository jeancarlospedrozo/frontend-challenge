<div id="top" class="top-bar">
    <div class="top-bar__inner container">
        <p class="top-bar__item">
            <x-icon name="truck" :size="16" class="top-bar__icon" />
            Spedizione gratuita per ordini superiori a {{ \App\Support\Format::price(config('site.free_shipping_threshold')) }}
        </p>
        <p class="top-bar__item top-bar__item--secondary">
            Assistenza: <a href="{{ config('site.contact.phone_href') }}" class="top-bar__link">{{ config('site.contact.phone') }}</a> · {{ config('site.contact.hours_short') }}
        </p>
    </div>
</div>
