<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Event;

class CertificateController extends Controller
{
    public function getCertificateData($eventId, $userId)
    {
        $user = User::findOrFail($userId);
        $event = Event::findOrFail($eventId);

        return response()->json([
            'user' => [
                'name' => $user->name,
            ],
            'event' => [
                'title' => $event->title,
                'date' => $event->date,
            ],
            'logo_url' => asset('images/university_logo.png')
        ]);
    }
}
