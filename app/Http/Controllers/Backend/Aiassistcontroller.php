<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AiAssistController extends Controller
{
    
    public function handle(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'action' => 'required|string|in:improve,summarize,expand,fix_grammar,translate_hi,translate_en,generate',
            'text'   => 'required|string|max:8000',
            'tone'   => 'nullable|string|in:default,professional,friendly,persuasive,seo',
            'length' => 'nullable|string|in:auto,short,medium,long',
        ]);

        $action = $validated['action'];
        $text   = $validated['text'];
        $tone   = $validated['tone']   ?? 'default';
        $length = $validated['length'] ?? 'auto';
        $prompt = $this->buildPrompt($action, $text, $tone, $length);
        try {
            $result = $this->cleanHtml($this->callOpenAi($prompt));

            if ($result === '') {
                return response()->json(
                    ['error' => 'AI returned an empty response. Please try again.'],
                    502,
                );
            }

            return response()->json(['result' => $result]);
        } catch (\Throwable $e) {
            Log::error('AI Assist failed', [
                'action'  => $action,
                'message' => $e->getMessage(),
            ]);

            return response()->json(
                ['error' => 'AI request failed. Please try again.'],
                500,
            );
        }
    }

    /**
     * Build the actual prompt sent to the LLM based on the chosen action.
     */
    private function buildPrompt(string $action, string $text, string $tone, string $length): string
    {
        $extra = '';

        $extra .= match ($tone) {
            'professional' => ' Use a professional, authoritative tone.',
            'friendly'     => ' Use a warm, friendly and conversational tone.',
            'persuasive'   => ' Use a persuasive, sales-oriented tone.',
            'seo'          => ' Write SEO-friendly copy with natural keywords and descriptive headings.',
            default        => '',
        };

        $extra .= match ($length) {
            'short'  => ' Keep it around 150 words.',
            'medium' => ' Keep it around 400 words.',
            'long'   => ' Write around 800 words.',
            default  => '',
        };

        $instruction = match ($action) {
            'improve'      => 'Improve the writing quality of the following content. Keep the meaning the same.',
            'summarize'    => 'Summarize the following content, keeping the key points.',
            'expand'       => 'Expand the following content with more relevant detail, keeping the same tone.',
            'fix_grammar'  => 'Fix grammar and spelling mistakes in the following content without changing its meaning.',
            'translate_hi' => 'Translate the following content to Hindi.',
            'translate_en' => 'Translate the following content to English.',
            'generate'     => 'Write content based on the following brief.',
            default        => 'Process the following content.',
        };

        return $instruction . $extra . "\n\n---\n" . $text;
    }

    /**
     * Call OpenAI's Chat Completions API.
     */
    private function callOpenAi(string $prompt): string
    {
        $apiKey = config('services.openai.key');

        if (empty($apiKey)) {
            throw new \RuntimeException('OPENAI_API_KEY is not configured.');
        }

        $response = Http::withToken($apiKey)
            ->timeout(60)
            ->post('https://api.openai.com/v1/chat/completions', [
                'model' => config('services.openai.model', 'gpt-4o-mini'),
                'messages' => [
                    [
                        'role' => 'system',
                        'content' =>
                            'You are a writing assistant inside a blog CMS rich-text editor. ' .
                            'Reply with a clean HTML fragment ONLY, using these tags: ' .
                            'h2, h3, h4, p, ul, ol, li, strong, em, blockquote, a, table, tr, th, td, br, hr. ' .
                            'Never use markdown, never wrap the answer in code fences, and never output ' .
                            '<html>, <head>, <body>, <style>, <script> or DOCTYPE. ' .
                            'Do not use style or class attributes. ' .
                            'Do not add any commentary before or after the HTML.',
                    ],
                    ['role' => 'user', 'content' => $prompt],
                ],
                'temperature' => 0.7,
                'max_tokens'  => 2500,
            ]);

        if ($response->failed()) {
            throw new \RuntimeException(
                'OpenAI API error: ' . $response->status() . ' ' . $response->body(),
            );
        }

        return trim((string) $response->json('choices.0.message.content', ''));
    }

    /**
     * Make the model output safe and editor-ready.
     */
    private function cleanHtml(string $raw): string
    {
        $out = trim($raw);
        $out = preg_replace('/^```[a-zA-Z]*\s*/', '', $out);
        $out = preg_replace('/```\s*$/', '', trim((string) $out));
        $out = preg_replace('/<!DOCTYPE[^>]*>/i', '', (string) $out);
        $out = preg_replace('#</?(html|head|body)[^>]*>#i', '', (string) $out);
        $out = preg_replace('#<(script|style)\b[^>]*>.*?</\1>#is', '', (string) $out);
        $out = trim((string) $out);
        if ($out !== '' && strip_tags($out) === $out) {
            $html = '';
            foreach (preg_split('/\n{2,}/', $out) ?: [] as $para) {
                $para = trim($para);
                if ($para !== '') {
                    $html .= '<p>' . nl2br(htmlspecialchars($para, ENT_QUOTES, 'UTF-8')) . '</p>';
                }
            }
            return $html;
        }
        $out = strip_tags($out, '<h1><h2><h3><h4><h5><h6><p><br><hr><strong><b><em><i><u><s><ul><ol><li><blockquote><a><img><table><thead><tbody><tr><th><td>');
        $out = preg_replace('/\son[a-z]+\s*=\s*["\'][^"\']*["\']/i', '', $out);

        return trim((string) $out);
    }
}