@props(['level'])
@php $description = config("site.levels.{$level}"); @endphp
<span class="level-badge" title="{{ $description }}">
    Livello {{ $level }}<span class="u-sr-only">: {{ $description }}</span>
</span>
