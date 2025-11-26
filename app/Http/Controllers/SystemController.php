<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SystemController extends Controller
{

    public function lp(){
        return Inertia::render('lp', []);
    }
    public function index(){
        return Inertia::render('pages', []);
    }


    public function create_pages(){
        return Inertia::render('create_pages', []);
    }

    //
}
