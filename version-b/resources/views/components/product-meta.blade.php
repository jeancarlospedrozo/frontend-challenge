{{-- Block: meta. Autore + età (test) oppure docente + data + durata (corso). --}}
@props(['product'])
<dl class="meta">
    <div class="meta__item">
        <dt class="u-sr-only">{{ $product->isTest() ? 'Autore' : 'Docente' }}</dt>
        <x-icon name="pen" :size="16" class="meta__icon" />
        <dd class="meta__value meta__value--clamp">{{ $product->person() }}</dd>
    </div>
    @if ($product->isTest())
        <div class="meta__item">
            <dt class="u-sr-only">Età di applicazione</dt>
            <x-icon name="users" :size="16" class="meta__icon" />
            <dd class="meta__value">{{ \App\Support\Format::ageRange($product->ageMin, $product->ageMax) }}</dd>
        </div>
    @else
        <div class="meta__group">
            <div class="meta__item">
                <dt class="u-sr-only">Data di inizio</dt>
                <x-icon name="calendar" :size="16" class="meta__icon" />
                <dd class="meta__value">Dal <time datetime="{{ $product->startDate }}">{{ \App\Support\Format::date($product->startDate) }}</time></dd>
            </div>
            <div class="meta__item">
                <dt class="u-sr-only">Durata</dt>
                <x-icon name="clock" :size="16" class="meta__icon" />
                <dd class="meta__value">{{ $product->durationHours }} ore</dd>
            </div>
        </div>
    @endif
</dl>
