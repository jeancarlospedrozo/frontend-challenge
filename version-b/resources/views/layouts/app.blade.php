<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Giunti Psychometrics Italia – Test psicologici e formazione')</title>
    <meta name="description" content="@yield('description', 'Catalogo di test psicologici validati e corsi di formazione per psicologi, scuole e organizzazioni.')">
    <meta name="theme-color" content="#1B4F8A">
    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="preconnect" href="https://images.unsplash.com">
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">
    @stack('head')
</head>
<body class="page">
    <a href="#contenuto" class="skip-link">Vai al contenuto principale</a>

    @include('partials.top-bar')
    @include('partials.header')

    <main id="contenuto" class="page__main">
        @yield('content')
    </main>

    @include('partials.footer')

    @stack('dialogs')

    <script src="{{ mix('js/app.js') }}" defer></script>
</body>
</html>
