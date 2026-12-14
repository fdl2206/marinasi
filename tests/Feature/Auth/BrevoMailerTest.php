<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\Exception\TransportException;
use Tests\TestCase;

class BrevoMailerTest extends TestCase
{
    use RefreshDatabase;

    public function test_password_reset_email_is_sent_via_brevo_http_api(): void
    {
        config([
            'mail.default' => 'brevo',
            'services.brevo.key' => 'test-brevo-key',
            'mail.from.address' => 'noreply@putranugraha.co.id',
            'mail.from.name' => 'CV. Putra Nugraha',
        ]);
        Mail::purge('brevo');

        Http::fake([
            'https://api.brevo.com/v3/smtp/email' => Http::response(['messageId' => '<abc>'], 201),
        ]);

        $user = User::factory()->create();

        $response = $this->post('/forgot-password', [
            'email' => $user->email,
        ]);

        $response->assertSessionHas('status');

        Http::assertSent(function (Request $request) use ($user): bool {
            $data = $request->data();

            return $request->url() === 'https://api.brevo.com/v3/smtp/email'
                && $request->hasHeader('api-key', 'test-brevo-key')
                && data_get($data, 'to.0.email') === $user->email
                && data_get($data, 'sender.email') === 'noreply@putranugraha.co.id'
                && str_contains((string) data_get($data, 'htmlContent', ''), '/reset-password/');
        });
    }

    public function test_brevo_transport_throws_when_api_key_is_missing(): void
    {
        config([
            'mail.default' => 'brevo',
            'services.brevo.key' => '',
            'mail.from.address' => 'noreply@putranugraha.co.id',
            'mail.from.name' => 'CV. Putra Nugraha',
        ]);
        Mail::purge('brevo');

        Http::fake();

        $this->expectException(TransportException::class);

        Mail::mailer('brevo')->raw('Tes isi email', function ($message): void {
            $message->to('buyer@example.com')->subject('Tes Brevo');
        });
    }

    public function test_brevo_transport_throws_when_brevo_api_fails(): void
    {
        config([
            'mail.default' => 'brevo',
            'services.brevo.key' => 'invalid-key',
            'mail.from.address' => 'noreply@putranugraha.co.id',
            'mail.from.name' => 'CV. Putra Nugraha',
        ]);
        Mail::purge('brevo');

        Http::fake([
            'https://api.brevo.com/v3/smtp/email' => Http::response(['message' => 'Unauthorized'], 401),
        ]);

        $this->expectException(TransportException::class);

        Mail::mailer('brevo')->raw('Tes isi email', function ($message): void {
            $message->to('buyer@example.com')->subject('Tes Brevo');
        });
    }
}
