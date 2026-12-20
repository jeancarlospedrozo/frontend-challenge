{{-- Block: format-badge. Un modificatore di colore + icona per ogni formato. --}}
@props(['format'])
@php
    $variants = [
        'Cartaceo' => ['paper', 'book'],
        'Digitale' => ['digital', 'monitor'],
        'Corso online' => ['online', 'play'],
        'In presenza' => ['onsite', 'pin'],
    ];
    [$modifier, $icon] = $variants[$format];
@endphp
<span {{ $attributes->class(['format-badge', "format-badge--{$modifier}"]) }}>
    <span class="format-badge__dot"><x-icon :name="$icon" :size="12" :stroke="2.5" /></span>
    <span class="u-sr-only">Formato: </span>{{ $format }}
</span>
