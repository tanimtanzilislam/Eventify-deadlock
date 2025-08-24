<?php

use App\Http\Controllers\CertificateController;

Route::get('/certificate-data/{eventId}/{userId}', [CertificateController::class, 'getCertificateData']);