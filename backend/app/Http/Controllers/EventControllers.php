<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index(){
        return response()->json(['events'=>['Event A','Event B']]);
    }

    public function store(Request $request){
        // Only admin can reach here
        return response()->json(['message'=>'Event created successfully']);
    }
}
