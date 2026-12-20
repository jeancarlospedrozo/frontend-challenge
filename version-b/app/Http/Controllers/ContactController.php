<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;

class ContactController extends Controller
{
    /**
     * Invio dimostrativo: i dati vengono validati ma non salvati né inoltrati.
     */
    public function store(ContactRequest $request): JsonResponse|RedirectResponse
    {
        $firstName = Str::of($request->validated('name'))->explode(' ')->first();

        if ($request->expectsJson()) {
            return response()->json(['name' => $firstName]);
        }

        return redirect()->to(route('home').'#contatti')->with('contact_success', $firstName);
    }
}
