<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Stesse regole della validazione jQuery (resources/js/modules/contact.js),
 * così il form resta coerente anche senza JavaScript.
 */
class ContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => trim((string) $this->input('name')),
            'email' => trim((string) $this->input('email')),
            'message' => trim((string) $this->input('message')),
        ]);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'email' => ['required', 'string', 'max:150', 'regex:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'name.required' => 'Il nome è obbligatorio.',
            'name.min' => 'Il nome deve contenere almeno 2 caratteri.',
            'name.max' => 'Il nome può contenere al massimo 100 caratteri.',
            'email.required' => "L'email è obbligatoria.",
            'email.regex' => 'Inserisci un indirizzo email valido (es. nome@dominio.it).',
            'email.max' => "L'email può contenere al massimo 150 caratteri.",
            'message.required' => 'Il messaggio è obbligatorio.',
            'message.min' => 'Il messaggio deve contenere almeno 10 caratteri.',
            'message.max' => 'Il messaggio può contenere al massimo 2000 caratteri.',
        ];
    }

    protected function getRedirectUrl(): string
    {
        return route('home').'#contatti';
    }
}
