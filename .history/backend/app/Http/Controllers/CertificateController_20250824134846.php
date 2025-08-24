// CertificateController.php
<?php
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
