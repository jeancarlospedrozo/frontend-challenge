{{-- Block: logo. Modifier: logo--light (su sfondo scuro). --}}
@props(['tone' => 'dark'])
<a href="#top" {{ $attributes->class(['logo', 'logo--light' => $tone === 'light']) }} aria-label="Giunti Psychometrics – torna all'inizio">
    <span class="logo__mark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
            <path d="M12 3v18M7 7.5a5 5 0 0 0 10 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="12" cy="17" r="1.6" fill="#0EA5E9"/>
        </svg>
    </span>
    <span class="logo__text">
        <span class="logo__name">Giunti</span>
        <span class="logo__tagline">Psychometrics</span>
    </span>
</a>
