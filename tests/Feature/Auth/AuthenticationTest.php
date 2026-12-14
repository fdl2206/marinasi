<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Password;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_buyer_selecting_seller_portal_still_enters_buyer_dashboard(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
            'portal' => 'seller',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->get('/dashboard')->assertRedirect(route('buyer.dashboard'));
        $this->get('/seller/dashboard')->assertForbidden();
    }

    public function test_seller_selecting_buyer_portal_still_enters_seller_dashboard(): void
    {
        $seller = User::factory()->seller()->create();

        $this->post('/login', [
            'email' => $seller->email,
            'password' => 'password',
            'portal' => 'buyer',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->get('/dashboard')->assertRedirect(route('seller.dashboard'));
    }

    public function test_intended_seller_url_does_not_bypass_buyer_authorization(): void
    {
        $buyer = User::factory()->create();
        $this->get('/seller/orders')->assertRedirect(route('login'));

        $this->post('/login', [
            'email' => $buyer->email,
            'password' => 'password',
        ])->assertRedirect('/seller/orders');

        $this->get('/seller/orders')->assertForbidden();
    }

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');

        $response->assertStatus(200);
    }

    public function test_users_can_authenticate_using_the_login_screen(): void
    {
        $user = User::factory()->create();

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_users_can_not_authenticate_with_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_users_can_logout(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/logout');

        $this->assertGuest();
        $response->assertRedirect('/');
    }

    public function test_progressive_lockout_escalates_after_five_failed_attempts_and_unlocks_on_password_reset(): void
    {
        $user = User::factory()->create();

        // Attempts 1–3: failed login, no lockout_seconds
        for ($attempt = 1; $attempt <= 3; $attempt++) {
            $response = $this->post('/login', [
                'email' => $user->email,
                'password' => 'wrong-password',
            ]);

            $this->assertGuest();
            $response->assertSessionHasErrors('email');
            $response->assertSessionDoesntHaveErrors('lockout_seconds');
        }

        // Attempt 4: warning that 1 attempt remains
        $fourthResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
        $fourthResponse->assertSessionDoesntHaveErrors('lockout_seconds');
        $this->assertStringContainsString('Sisa 1 percobaan', (string) session('errors')->first('email'));

        // Attempt 5: 60s lockout triggered
        $fifthResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
        $fifthResponse->assertSessionHasErrors(['email', 'lockout_seconds']);
        $this->assertSame('60', session('errors')->first('lockout_seconds'));

        // Immediate attempt with correct password is still rejected while locked
        $lockedCorrectResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertGuest();
        $lockedCorrectResponse->assertSessionHasErrors(['email', 'lockout_seconds']);

        // Escalate to 300s (attempt 6)
        $this->travel(61)->seconds();
        $sixthResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
        $sixthResponse->assertSessionHasErrors(['email', 'lockout_seconds']);
        $this->assertSame('300', session('errors')->first('lockout_seconds'));

        // Escalate to 900s (attempt 7)
        $this->travel(301)->seconds();
        $seventhResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
        $seventhResponse->assertSessionHasErrors(['email', 'lockout_seconds']);
        $this->assertSame('900', session('errors')->first('lockout_seconds'));

        // Escalate to 1800s cap (attempt 8)
        $this->travel(901)->seconds();
        $eighthResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
        $eighthResponse->assertSessionHasErrors(['email', 'lockout_seconds']);
        $this->assertSame('1800', session('errors')->first('lockout_seconds'));

        // While locked at 1800s, reset password unlocks the account immediately
        $token = Password::createToken($user);

        $resetResponse = $this->post('/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'NewPassword123!',
            'password_confirmation' => 'NewPassword123!',
        ]);

        $resetResponse->assertRedirect(route('login'));

        $loginResponse = $this->post('/login', [
            'email' => $user->email,
            'password' => 'NewPassword123!',
        ]);

        $this->assertAuthenticated();
        $loginResponse->assertRedirect(route('dashboard', absolute: false));
    }
}
