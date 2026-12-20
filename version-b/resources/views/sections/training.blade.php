<section id="formazione" class="training container" aria-labelledby="formazione-title">
    <div class="training__card">
        <div class="training__glow" aria-hidden="true"></div>
        <div class="training__content">
            <div class="section-head">
                <p class="section-head__eyebrow">Formazione</p>
                <h2 id="formazione-title" class="section-head__title">Aggiorna le tue competenze con i nostri esperti</h2>
                <p class="section-head__lead">
                    Percorsi pratici sull'uso dei test, dalla somministrazione all'interpretazione, pensati per chi
                    lavora ogni giorno in ambito clinico, scolastico e organizzativo.
                </p>
            </div>
            <x-button class="training__cta js-show-category" data-category="formazione">
                Vedi i corsi in partenza <x-icon name="arrow-right" :size="18" />
            </x-button>
        </div>
        <ul class="training__points">
            @foreach (config('site.training_points') as $point)
                <li class="training__point">
                    <span class="training__point-icon"><x-icon :name="$point['icon']" :size="18" /></span>
                    {{ $point['text'] }}
                </li>
            @endforeach
        </ul>
    </div>
</section>
