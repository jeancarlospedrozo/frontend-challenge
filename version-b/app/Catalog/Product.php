<?php

namespace App\Catalog;

use InvalidArgumentException;

/**
 * Prodotto del catalogo: un test (autore, età, livello di qualifica)
 * oppure un corso (docente, data di inizio, durata).
 */
final readonly class Product
{
    public const KIND_TEST = 'test';
    public const KIND_COURSE = 'course';

    public const FORMATS = ['Cartaceo', 'Digitale', 'Corso online', 'In presenza'];

    public function __construct(
        public string $id,
        public string $kind,
        public string $slug,
        public string $name,
        public string $category,
        public string $format,
        public string $description,
        public string $imageId,
        public string $imageAlt,
        /** Prezzo di listino in euro (IVA inclusa). */
        public float $price,
        /** Prezzo scontato in euro; null se non c'è promozione. */
        public ?float $salePrice = null,
        public bool $isNew = false,
        // Solo test
        public ?string $author = null,
        public ?int $ageMin = null,
        public ?int $ageMax = null,
        public ?string $level = null,
        // Solo corsi
        public ?string $teacher = null,
        public ?string $startDate = null,
        public ?int $durationHours = null,
    ) {
        if (! in_array($kind, [self::KIND_TEST, self::KIND_COURSE], true)) {
            throw new InvalidArgumentException("Tipo di prodotto non valido: {$kind}");
        }
        if (! in_array($format, self::FORMATS, true)) {
            throw new InvalidArgumentException("Formato non valido: {$format}");
        }
        if ($kind === self::KIND_TEST && ($author === null || $ageMin === null || $level === null)) {
            throw new InvalidArgumentException("Il test {$id} richiede autore, età e livello.");
        }
        if ($kind === self::KIND_COURSE && ($teacher === null || $startDate === null || $durationHours === null)) {
            throw new InvalidArgumentException("Il corso {$id} richiede docente, data di inizio e durata.");
        }
    }

    /** @param  array<string, mixed>  $data */
    public static function fromArray(array $data): self
    {
        return new self(
            id: $data['id'],
            kind: $data['kind'],
            slug: $data['slug'],
            name: $data['name'],
            category: $data['category'],
            format: $data['format'],
            description: $data['description'],
            imageId: $data['image']['id'],
            imageAlt: $data['image']['alt'],
            price: (float) $data['price'],
            salePrice: isset($data['sale_price']) ? (float) $data['sale_price'] : null,
            isNew: $data['is_new'] ?? false,
            author: $data['author'] ?? null,
            ageMin: $data['age']['min'] ?? null,
            ageMax: $data['age']['max'] ?? null,
            level: $data['level'] ?? null,
            teacher: $data['teacher'] ?? null,
            startDate: $data['start_date'] ?? null,
            durationHours: $data['duration_hours'] ?? null,
        );
    }

    public function isTest(): bool
    {
        return $this->kind === self::KIND_TEST;
    }

    public function isCourse(): bool
    {
        return $this->kind === self::KIND_COURSE;
    }

    /** Autore (test) o docente (corso). */
    public function person(): string
    {
        return $this->isTest() ? $this->author : $this->teacher;
    }

    public function hasDiscount(): bool
    {
        return $this->salePrice !== null && $this->salePrice < $this->price;
    }

    public function finalPrice(): float
    {
        return $this->hasDiscount() ? $this->salePrice : $this->price;
    }

    public function discountPercent(): ?int
    {
        return $this->hasDiscount()
            ? (int) round(($this->price - $this->salePrice) / $this->price * 100)
            : null;
    }

    public function imageUrl(int $width = 800): string
    {
        return "https://images.unsplash.com/{$this->imageId}?auto=format&fit=crop&w={$width}&q=70";
    }

    public function imageSrcset(array $widths = [400, 640, 800, 1200]): string
    {
        return collect($widths)->map(fn (int $w) => $this->imageUrl($w)." {$w}w")->implode(', ');
    }

    /**
     * Dati minimi per il carrello lato client (jQuery).
     *
     * @return array<string, mixed>
     */
    public function toCartArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'format' => $this->format,
            'price' => $this->price,
            'finalPrice' => $this->finalPrice(),
            'image' => $this->imageUrl(160),
        ];
    }
}
