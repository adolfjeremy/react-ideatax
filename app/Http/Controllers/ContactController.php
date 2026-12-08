<?php

namespace App\Http\Controllers;

use App\Models\ConsultationMeetings;
use App\Models\Page;
use Inertia\Inertia;
use App\Models\Service;
use App\Http\Requests\StoreContactRequest;
use Illuminate\Support\Facades\Log;
class ContactController extends Controller
{
    public function index()
    {
        $page = Page::findOrFail(6);
        $services= Service::all();
        return Inertia::render('Contact/Contact', [
            "page" => $page,
            "services" => $services,
        ]);
    }

    public function store(StoreContactRequest $request)
    {
        try {
            $data = $request->validated();
            $data['gender'] = in_array($data['salutation'], ['Mr', 'Bapak'], true) ? 'Male' : 'Female';

            ConsultationMeetings::create($data);

            return redirect()->back()->with([
                'message' => "Meeting schedule set successfully",
                'type' => 'success'
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to store contact us submission.', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'data' => $request->all()
            ]);

            return redirect()->back()->with([
                'message' => "An unexpected error occurred. Please try again later.",
                'type' => 'error'
            ]);
        }
    }
}
