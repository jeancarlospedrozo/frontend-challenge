<?php

/*
|--------------------------------------------------------------------------
| Contenuti statici della landing
|--------------------------------------------------------------------------
| Navigazione, contatti e testi ripetuti. Nessun dato è scritto a mano
| dentro le viste: le viste leggono da qui con config('site.*').
*/

return [

    'nav' => [
        ['label' => 'Test', 'href' => '#catalogo'],
        ['label' => 'Formazione', 'href' => '#formazione'],
        ['label' => 'Risorse', 'href' => '#risorse'],
        ['label' => 'Contatti', 'href' => '#contatti'],
    ],

    'contact' => [
        'email' => 'info@example.it',
        'phone' => '055 000 0000',
        'phone_href' => 'tel:+390550000000',
        'hours' => 'Lun–Ven, 9:00–18:00',
        'hours_short' => 'Lun–Ven 9–18',
    ],

    'free_shipping_threshold' => 50,

    'hero' => [
        'stats' => [
            ['value' => '75+', 'label' => 'anni di esperienza'],
            ['value' => '500+', 'label' => 'strumenti validati'],
            ['value' => '20', 'label' => 'paesi in Europa e LatAm'],
        ],
        'highlights' => ['Norme italiane aggiornate', 'Scoring digitale incluso', 'Crediti ECM sui corsi'],
    ],

    'trust' => [
        ['title' => 'Test validati', 'text' => 'Norme su campioni italiani', 'icon' => 'shield'],
        ['title' => 'Spedizione gratuita', 'text' => 'Per ordini oltre 50,00 €', 'icon' => 'truck'],
        ['title' => 'Pagamenti sicuri', 'text' => 'Carta, bonifico, PayPal', 'icon' => 'lock'],
        ['title' => 'Assistenza dedicata', 'text' => 'Esperti a tua disposizione', 'icon' => 'help'],
    ],

    'training_points' => [
        ['icon' => 'play', 'text' => 'Corsi online con lezioni on demand'],
        ['icon' => 'pin', 'text' => 'Workshop in presenza a Firenze e Milano'],
        ['icon' => 'calendar', 'text' => 'Nuove edizioni ogni mese'],
    ],

    // Livelli di qualifica richiesti per acquistare i test.
    'levels' => [
        'A' => 'Acquistabile da professionisti HR, insegnanti e formatori',
        'B' => 'Riservato a laureati in psicologia o professioni sanitarie',
        'C' => "Riservato a psicologi iscritti all'Albo",
    ],

    'footer' => [
        [
            'title' => 'Catalogo',
            'links' => [
                ['label' => 'Test psicologici', 'href' => '#catalogo'],
                ['label' => 'Corsi di formazione', 'href' => '#formazione'],
                ['label' => 'Novità', 'href' => '#catalogo'],
                ['label' => 'Livelli di qualifica', 'href' => '#risorse'],
            ],
        ],
        [
            'title' => 'Area clienti',
            'links' => [
                ['label' => 'Centro assistenza', 'href' => '#contatti'],
                ['label' => 'Spedizioni e resi', 'href' => '#risorse'],
                ['label' => 'Termini e condizioni', 'href' => '#risorse'],
                ['label' => 'Privacy e cookie', 'href' => '#risorse'],
            ],
        ],
        [
            'title' => 'Azienda',
            'links' => [
                ['label' => 'Chi siamo', 'href' => '#risorse'],
                ['label' => 'Lavora con noi', 'href' => '#risorse'],
                ['label' => 'Codice etico', 'href' => '#risorse'],
                ['label' => 'Contatti', 'href' => '#contatti'],
            ],
        ],
    ],

    'socials' => ['Facebook', 'Instagram', 'LinkedIn', 'YouTube'],


];
