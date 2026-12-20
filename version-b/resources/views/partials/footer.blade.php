<footer class="footer" aria-labelledby="footer-heading">
    <h2 id="footer-heading" class="u-sr-only">Informazioni sul sito</h2>
    <div class="footer__grid container">
        <div class="footer__brand">
            <x-logo tone="light" />
            <p class="footer__about">
                Da oltre 75 anni sviluppiamo strumenti di valutazione psicologica e formazione per i professionisti in
                Europa e America Latina.
            </p>
            <ul class="footer__contacts">
                <li class="footer__contact">
                    <x-icon name="mail" :size="16" class="footer__contact-icon" />
                    <a href="mailto:{{ config('site.contact.email') }}" class="footer__contact-link">{{ config('site.contact.email') }}</a>
                </li>
                <li class="footer__contact">
                    <x-icon name="phone" :size="16" class="footer__contact-icon" />
                    <a href="{{ config('site.contact.phone_href') }}" class="footer__contact-link">{{ config('site.contact.phone') }}</a>
                </li>
            </ul>
            <x-social-icons />
        </div>

        @foreach (config('site.footer') as $column)
            <nav class="footer__column" aria-label="{{ $column['title'] }}">
                <h3 class="footer__title">{{ $column['title'] }}</h3>
                <ul class="footer__links">
                    @foreach ($column['links'] as $link)
                        <li><a href="{{ $link['href'] }}" class="footer__link">{{ $link['label'] }}</a></li>
                    @endforeach
                </ul>
            </nav>
        @endforeach
    </div>
    <div class="footer__bottom">
        <div class="footer__bottom-inner container">
            <p>© {{ now()->year }} Giunti Psychometrics S.r.l. Tutti i diritti riservati.</p>
            <p>Progetto dimostrativo · Dati e prodotti fittizi</p>
        </div>
    </div>
</footer>
