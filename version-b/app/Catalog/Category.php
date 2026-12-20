<?php

namespace App\Catalog;

final readonly class Category
{
    public function __construct(
        public string $id,
        public string $label,
    ) {}
}
