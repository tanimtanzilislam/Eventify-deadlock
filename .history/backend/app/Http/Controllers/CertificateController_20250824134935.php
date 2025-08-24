<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Models\User;
use App\Models\Event;

class CertificateController extends Controller
{
    public function generateCertificate($eventId, $userId)
    {
        $user = User::findOrFail($userId);
        $event = Event::findOrFail($eventId);

        $pdf = Pdf::loadView('certificates.participation', [
            'user' => $user,
            'event' => $event,
        ]);

        return $pdf->download('certificate_'.$user->name.'.pdf');
    }
}
