<?php

namespace App\Http\Controllers;

use App\Catalog\CatalogRepository;
use Illuminate\Contracts\View\View;

class HomeController extends Controller
{
    public function __invoke(CatalogRepository $catalog): View
    {
        $products = $catalog->products();

        return view('pages.home', [
            'products' => $products,
            'categories' => $catalog->categories(),
            'counts' => $products->countBy('category')->put('tutti', $products->count()),
            // Dati serializzati per il carrello jQuery (nessuna chiamata API).
            'cartCatalog' => $products->mapWithKeys(fn ($p) => [$p->id => $p->toCartArray()]),
        ]);
    }
}
