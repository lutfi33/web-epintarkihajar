<?php

use App\Http\Controllers\SystemController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Route::get('/', [SystemController::class, 'lp'])->name('lp');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('/pages', [SystemController::class, 'index'])->name('product.index');
    Route::get('/pages/create', [SystemController::class, 'create_pages'])->name('create_pages');
});

require __DIR__.'/settings.php';
