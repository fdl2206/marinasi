<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_seeder_creates_active_seller_and_is_idempotent(): void
    {
        $this->seed(AdminUserSeeder::class);
        $this->seed(AdminUserSeeder::class);

        $admins = User::query()->where('email', 'admin@putranugraha.co.id')->get();

        $this->assertCount(1, $admins);

        $admin = $admins->first();
        $this->assertTrue($admin->is_seller);
        $this->assertTrue($admin->is_active);
        $this->assertNotNull($admin->email_verified_at);
    }

    public function test_seeded_admin_can_login_and_access_seller_dashboard(): void
    {
        $this->seed(AdminUserSeeder::class);

        $this->post('/login', [
            'email' => 'admin@putranugraha.co.id',
            'password' => 'AdminPutraNugraha2026!',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->assertAuthenticated();

        $this->get('/seller/dashboard')->assertOk();
    }

    public function test_database_seeder_is_idempotent_and_creates_admin_and_verified_buyer(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $admins = User::query()->where('email', 'admin@putranugraha.co.id')->get();
        $buyers = User::query()->where('email', 'test@example.com')->get();

        $this->assertCount(1, $admins);
        $this->assertCount(1, $buyers);
        $this->assertSame(2, User::query()->count());

        $this->assertTrue($admins->first()->is_seller);
        $this->assertTrue($buyers->first()->isVerifiedBuyer());
    }
}
