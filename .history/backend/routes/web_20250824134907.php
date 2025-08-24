<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CertificateController;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/api/certificate-data/{eventId}/{userId}', [CertificateController::class, 'getCertificateData']);
