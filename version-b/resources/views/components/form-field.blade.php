{{--
    Block: field. Gli errori lato server (redirect senza JS) arrivano da $errors;
    quelli lato client li inserisce jQuery nello stesso elemento .field__error.
--}}
@props(['name', 'label', 'type' => 'text', 'textarea' => false, 'hint' => null])
@php
    $id = "contact-{$name}";
    $error = $errors->first($name);
    $describedBy = $error ? "{$id}-error" : ($hint ? "{$id}-hint" : null);
@endphp
<div @class(['field', 'field--invalid' => $error]) data-field="{{ $name }}">
    <label for="{{ $id }}" class="field__label">{{ $label }} <span class="field__required" aria-hidden="true">*</span></label>
    @if ($textarea)
        <textarea id="{{ $id }}" name="{{ $name }}" {{ $attributes->class(['field__control', 'field__control--textarea']) }}
                  required @if ($error) aria-invalid="true" @endif
                  @if ($describedBy) aria-describedby="{{ $describedBy }}" @endif>{{ old($name) }}</textarea>
    @else
        <input id="{{ $id }}" name="{{ $name }}" type="{{ $type }}" value="{{ old($name) }}"
               {{ $attributes->class(['field__control']) }}
               required @if ($error) aria-invalid="true" @endif
               @if ($describedBy) aria-describedby="{{ $describedBy }}" @endif>
    @endif
    @if ($hint)
        <p id="{{ $id }}-hint" class="field__hint" @if ($error) hidden @endif>{{ $hint }}</p>
    @endif
    <p id="{{ $id }}-error" class="field__error" @unless ($error) hidden @endunless>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" class="field__error-icon"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 13.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 6a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1Z"/></svg>
        <span class="field__error-text">{{ $error }}</span>
    </p>
</div>
