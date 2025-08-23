<?php

use App\Http\Controllers\AuthController;

Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login']);

Route::middleware('auth:sanctum')->group(function(){
    Route::post('/logout',[AuthController::class,'logout']);

    Route::middleware('role:admin')->group(function(){
        Route::get('/admin/dashboard', function(){ return 'Admin only'; });
    });

    Route::middleware('role:student')->group(function(){
        Route::get('/student/dashboard', function(){ return 'Student only'; });
    });





    Route::middleware(['auth:sanctum','role:student'])->group(function(){
    Route::get('/events/upcoming',[EventController::class,'upcoming']);
    Route::post('/events/register/{id}',[EventController::class,'register']);
    Route::post('/events/unregister/{id}',[EventController::class,'unregister']);
    Route::get('/events/my',[EventController::class,'myEvents']);
});

});

