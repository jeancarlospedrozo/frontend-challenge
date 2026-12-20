<?php

namespace App\Support;

use Illuminate\Support\Carbon;

/**
 * Formattazione all'italiana usata dalle viste Blade.
 * La stessa logica esiste in resources/js/modules/format.js per il carrello.
 */
final class Format
{
    /** 1250 → "1.250,00 €" */
    public static function price(float $amount): string
    {
        return number_format($amount, 2, ',', '.').' €';
    }

    /** "2027-03-12" → "12 marzo 2027" */
    public static function date(string $isoDate): string
    {
        return Carbon::parse($isoDate)->locale('it')->translatedFormat('j F Y');
    }

    public static function ageRange(int $min, ?int $max): string
    {
        return $max === null ? "Da {$min} anni" : "{$min}–{$max} anni";
    }

}
