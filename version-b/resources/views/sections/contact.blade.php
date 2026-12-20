{{--
    Block: contact. Validazione client-side con jQuery (modules/contact.js) e invio AJAX;
    senza JavaScript il form fa un POST classico validato da ContactRequest.
--}}
@php
    $contacts = [
        ['icon' => 'mail', 'label' => 'Email', 'value' => config('site.contact.email'), 'href' => 'mailto:'.config('site.contact.email')],
        ['icon' => 'phone', 'label' => 'Telefono', 'value' => config('site.contact.phone'), 'href' => config('site.contact.phone_href')],
        ['icon' => 'clock', 'label' => 'Orari', 'value' => config('site.contact.hours'), 'href' => null],
    ];
    $successName = session('contact_success');
@endphp
<section id="contatti" class="contact" aria-labelledby="contatti-title">
    <div class="contact__inner container">
        <div class="contact__intro">
            <div class="section-head">
                <p class="section-head__eyebrow">Contatti</p>
                <h2 id="contatti-title" class="section-head__title section-head__title--lg">Hai bisogno di aiuto nella scelta?</h2>
                <p class="section-head__lead">
                    Il nostro team di psicologi ti aiuta a individuare lo strumento più adatto. Ti rispondiamo entro un
                    giorno lavorativo.
                </p>
            </div>
            <ul class="contact__channels">
                @foreach ($contacts as $contact)
                    <li class="contact__channel">
                        <span class="icon-box icon-box--lg"><x-icon :name="$contact['icon']" /></span>
                        <span>
                            <span class="contact__channel-label">{{ $contact['label'] }}</span>
                            @if ($contact['href'])
                                <a href="{{ $contact['href'] }}" class="contact__channel-value contact__channel-value--link">{{ $contact['value'] }}</a>
                            @else
                                <span class="contact__channel-value">{{ $contact['value'] }}</span>
                            @endif
                        </span>
                    </li>
                @endforeach
            </ul>
        </div>

        <div class="contact__panel">
            <div class="contact__success js-contact-success" tabindex="-1" role="status" @unless ($successName) hidden @endunless>
                <span class="contact__success-icon"><x-icon name="check" :size="32" :stroke="2.5" /></span>
                <h3 class="contact__success-title">Grazie<span class="js-contact-success-name">{{ $successName ? ", {$successName}" : '' }}</span>!</h3>
                <p class="contact__success-text">Abbiamo ricevuto il tuo messaggio. Un nostro consulente ti risponderà al più presto.</p>
                <x-button variant="secondary" class="js-contact-again">Invia un altro messaggio</x-button>
            </div>

            <form class="contact__form js-contact-form" method="POST" action="{{ route('contact.store') }}"
                  novalidate aria-describedby="form-note" @if ($successName) hidden @endif>
                @csrf
                <x-form-field name="name" label="Nome" autocomplete="name" placeholder="Mario Rossi" />
                <x-form-field name="email" label="Email" type="email" autocomplete="email" inputmode="email" placeholder="mario.rossi@esempio.it" />
                <x-form-field name="message" label="Messaggio" :textarea="true" hint="Minimo 10 caratteri." placeholder="Raccontaci di cosa hai bisogno…" />

                <p class="contact__alert js-contact-alert" role="alert" hidden></p>

                <div class="contact__actions">
                    <p id="form-note" class="contact__note"><span class="field__required" aria-hidden="true">*</span> Campi obbligatori</p>
                    <x-button type="submit" size="lg" class="js-contact-submit">Invia messaggio</x-button>
                </div>
            </form>
        </div>
    </div>
</section>
