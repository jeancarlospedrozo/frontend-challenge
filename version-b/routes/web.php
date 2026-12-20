<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

// Il form funziona anche senza JavaScript (POST classico con redirect);
// con jQuery lo stesso endpoint risponde in JSON.
Route::post('/contatti', [ContactController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('contact.store');
