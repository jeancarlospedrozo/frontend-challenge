<?php

namespace App\Providers;

use App\Catalog\CatalogRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(
            CatalogRepository::class,
            fn () => new CatalogRepository(resource_path('data/catalog.php')),
        );
    }

    public function boot(): void
    {
        //
    }
}
