<?php

namespace App\Catalog;

use Illuminate\Support\Collection;

/**
 * Legge il catalogo dimostrativo da resources/data/catalog.php.
 * In un progetto reale questa classe interrogherebbe Magento o un'API headless.
 */
class CatalogRepository
{
    /** @var array{categories: Collection<int, Category>, products: Collection<int, Product>}|null */
    private ?array $cache = null;

    public function __construct(private readonly string $path) {}

    /** @return Collection<int, Category> */
    public function categories(): Collection
    {
        return $this->load()['categories'];
    }

    /** @return Collection<int, Product> */
    public function products(): Collection
    {
        return $this->load()['products'];
    }

    public function categoryLabel(string $id): ?string
    {
        return $this->categories()->firstWhere('id', $id)?->label;
    }

    /** @return array{categories: Collection<int, Category>, products: Collection<int, Product>} */
    private function load(): array
    {
        if ($this->cache !== null) {
            return $this->cache;
        }

        $data = require $this->path;

        return $this->cache = [
            'categories' => collect($data['categories'])
                ->map(fn (array $c) => new Category($c['id'], $c['label']))
                ->values(),
            'products' => collect($data['products'])
                ->map(fn (array $p) => Product::fromArray($p))
                ->values(),
        ];
    }
}
