{{-- Block: search. Ce ne sono due (desktop e mobile), sincronizzati da jQuery. --}}
@props(['id'])
<form role="search" action="#catalogo" {{ $attributes->class(['search', 'js-search-form']) }}>
    <label for="{{ $id }}" class="u-sr-only">Cerca nel catalogo</label>
    <x-icon name="search" :size="18" class="search__icon" />
    <input id="{{ $id }}" type="search" name="q" class="search__input js-search-input"
           placeholder="Cerca test o corsi…" autocomplete="off">
    <button type="button" class="search__clear js-search-clear" aria-label="Cancella ricerca" hidden>
        <x-icon name="close" :size="16" />
    </button>
</form>
