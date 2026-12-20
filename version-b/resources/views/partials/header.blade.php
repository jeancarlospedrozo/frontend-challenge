{{-- Block: header (sticky). Il modificatore header--scrolled lo aggiunge jQuery. --}}
<header class="header js-header">
    <div class="header__inner container">
        <x-logo class="header__logo" />

        <nav class="header__nav nav" aria-label="Navigazione principale">
            <ul class="nav__list">
                @foreach (config('site.nav') as $item)
                    <li><a href="{{ $item['href'] }}" class="nav__link">{{ $item['label'] }}</a></li>
                @endforeach
            </ul>
        </nav>

        <x-search-input id="search-desktop" class="header__search header__search--desktop" />

        <div class="header__actions">
            <button type="button" class="header__login">
                <x-icon name="user" :size="18" />Accedi
            </button>

            <button type="button" class="cart-button js-cart-open" aria-haspopup="dialog" aria-label="Carrello, vuoto">
                <x-icon name="cart" :size="22" />
                <span class="cart-button__count js-cart-count" aria-hidden="true" hidden></span>
            </button>

            <button type="button" class="header__burger js-menu-toggle" aria-expanded="false"
                    aria-controls="mobile-menu" aria-label="Apri menu">
                <x-icon name="menu" class="header__burger-icon header__burger-icon--open" />
                <x-icon name="close" class="header__burger-icon header__burger-icon--close" />
            </button>
        </div>
    </div>

    <div class="header__search header__search--mobile">
        <x-search-input id="search-mobile" />
    </div>

    <div id="mobile-menu" class="mobile-menu js-mobile-menu" hidden>
        <nav class="mobile-menu__inner container" aria-label="Navigazione mobile">
            <ul class="mobile-menu__list">
                @foreach (config('site.nav') as $item)
                    <li><a href="{{ $item['href'] }}" class="mobile-menu__link">{{ $item['label'] }}</a></li>
                @endforeach
            </ul>
            <button type="button" class="mobile-menu__login">
                <x-icon name="user" :size="18" />Accedi
            </button>
        </nav>
    </div>
</header>
