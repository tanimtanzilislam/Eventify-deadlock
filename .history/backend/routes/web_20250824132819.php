<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CertificateController;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/certificate/{eventId}/{userId}', [CertificateController::class, 'generateCertificate']);