<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Event;
use Illuminate\Support\Facades\Auth;

class EventController extends Controller
{
    // List all upcoming events
    public function upcoming(){
        return Event::where('start_time','>=',now())->get();
    }

    // Register for an event
    public function register($id){
        $user = Auth::user();
        $user->registeredEvents()->attach($id);
        return response()->json(['message'=>'Registered successfully']);
    }

    // Unregister from an event
    public function unregister($id){
        $user = Auth::user();
        $user->registeredEvents()->detach($id);
        return response()->json(['message'=>'Unregistered successfully']);
    }

    // Get student's registered events
    public function myEvents(){
        $user = Auth::user();
        return $user->registeredEvents;
    }
}
