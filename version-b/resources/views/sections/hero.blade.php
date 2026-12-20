<section class="hero" aria-labelledby="hero-title">
    <div class="hero__decor hero__decor--dots" aria-hidden="true"></div>
    <div class="hero__decor hero__decor--glow-top" aria-hidden="true"></div>
    <div class="hero__decor hero__decor--glow-bottom" aria-hidden="true"></div>

    <div class="hero__inner container">
        <div class="hero__content u-fade-up">
            <p class="hero__eyebrow"><span class="hero__eyebrow-dot" aria-hidden="true"></span>Catalogo 2027 · Nuove edizioni disponibili</p>
            <h1 id="hero-title" class="hero__title">Dove la scienza <span class="hero__title-accent">incontra</span> le persone</h1>
            <p class="hero__lead">
                Test psicologici validati e corsi di formazione per psicologi, scuole e organizzazioni. Tutto ciò che
                serve per una valutazione affidabile, in un unico posto.
            </p>
            <div class="hero__ctas">
                <x-button href="#catalogo" variant="light" size="lg">
                    Esplora il catalogo <x-icon name="arrow-right" :size="18" />
                </x-button>
                <x-button href="#formazione" variant="outline-light" size="lg">Scopri la formazione</x-button>
            </div>
            <ul class="hero__highlights">
                @foreach (config('site.hero.highlights') as $highlight)
                    <li class="hero__highlight"><x-icon name="check" :size="16" class="hero__highlight-icon" />{{ $highlight }}</li>
                @endforeach
            </ul>
        </div>

        <dl class="hero__stats">
            @foreach (config('site.hero.stats') as $stat)
                <div class="hero__stat u-fade-up" style="animation-delay: {{ 150 + $loop->index * 100 }}ms">
                    <dt class="u-sr-only">{{ $stat['label'] }}</dt>
                    <dd class="hero__stat-value">{{ $stat['value'] }}</dd>
                    <dd class="hero__stat-label" aria-hidden="true">{{ $stat['label'] }}</dd>
                </div>
            @endforeach
        </dl>
    </div>
</section>
