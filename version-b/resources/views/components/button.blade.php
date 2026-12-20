{{--
    Block: btn. Varianti: primary | secondary | light | outline-light. Taglie: md | lg.
    Con href diventa un link: <x-button href="#catalogo" variant="light" size="lg">…</x-button>
--}}
@props(['variant' => 'primary', 'size' => 'md', 'href' => null, 'type' => 'button'])
@php
    $classes = ['btn', "btn--{$variant}", 'btn--lg' => $size === 'lg', 'btn--sm' => $size === 'sm'];
@endphp
@if ($href)
    <a href="{{ $href }}" {{ $attributes->class($classes) }}>{{ $slot }}</a>
@else
    <button type="{{ $type }}" {{ $attributes->class($classes) }}>{{ $slot }}</button>
@endif
