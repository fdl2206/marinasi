<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([AdminUserSeeder::class, MitraCatalogSeeder::class]);

        $buyer = User::query()->firstOrNew(['email' => 'test@example.com']);

        $attributes = [
            'name' => $buyer->exists && ! empty($buyer->name) ? $buyer->name : 'Test User',
            'is_seller' => false,
            'is_active' => true,
            'email_verified_at' => $buyer->email_verified_at ?? now(),
            'verification_status' => User::VERIFICATION_VERIFIED,
            'verified_at' => $buyer->verified_at ?? now(),
            'company_name' => $buyer->exists && ! empty($buyer->company_name) ? $buyer->company_name : 'PT Contoh Klien B2B',
        ];

        if (! $buyer->exists) {
            $attributes['password'] = 'password';
        }

        $buyer->forceFill($attributes)->save();
    }
}
