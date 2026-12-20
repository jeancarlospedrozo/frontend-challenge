{{-- Block: logo. Modifier: logo--light (su sfondo scuro). --}}
@props(['tone' => 'dark'])
<a href="#top" {{ $attributes->class(['logo', 'logo--light' => $tone === 'light']) }} aria-label="Giunti Psychometrics – torna all'inizio">
    <span class="logo__text">
        <span class="logo__name">Giunti</span>
        <span class="logo__tagline">Psychometrics</span>
    </span>
</a>
