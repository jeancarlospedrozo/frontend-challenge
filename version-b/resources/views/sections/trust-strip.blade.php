<section class="trust container" aria-label="I nostri vantaggi">
    <ul class="trust__list">
        @foreach (config('site.trust') as $item)
            <li class="trust__item">
                <span class="icon-box trust__icon"><x-icon :name="$item['icon']" /></span>
                <span>
                    <span class="trust__title">{{ $item['title'] }}</span>
                    <span class="trust__text">{{ $item['text'] }}</span>
                </span>
            </li>
        @endforeach
    </ul>
</section>
