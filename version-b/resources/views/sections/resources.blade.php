<section id="risorse" class="levels section container" aria-labelledby="risorse-title">
    <div class="section-head">
        <p class="section-head__eyebrow">Risorse</p>
        <h2 id="risorse-title" class="section-head__title">Chi può acquistare i test?</h2>
        <p class="section-head__lead">
            Ogni test riporta il livello di qualifica richiesto, così sai subito se puoi acquistarlo. Lo trovi su
            ogni scheda del catalogo.
        </p>
    </div>
    <ol class="levels__list">
        @foreach (config('site.levels') as $level => $text)
            <li class="levels__item">
                <span class="levels__badge">{{ $level }}</span>
                <h3 class="levels__title">Livello {{ $level }}</h3>
                <p class="levels__text">{{ $text }}.</p>
            </li>
        @endforeach
    </ol>
</section>
