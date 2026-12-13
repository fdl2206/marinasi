<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    /**
     * Seed the default seller admin account idempotently.
     */
    public function run(): void
    {
        $adminName = (string) env('ADMIN_NAME', 'Admin CV. Putra Nugraha');
        $adminEmail = (string) env('ADMIN_EMAIL', 'admin@putranugraha.co.id');
        $adminPassword = (string) env('ADMIN_PASSWORD', 'AdminPutraNugraha2026!');

        $admin = User::query()->firstOrNew(['email' => $adminEmail]);

        $attributes = [
            'is_seller' => true,
            'is_active' => true,
            'email_verified_at' => $admin->email_verified_at ?? now(),
        ];

        if (! $admin->exists || empty($admin->name)) {
            $attributes['name'] = $adminName;
        }

        if (! $admin->exists) {
            $attributes['password'] = $adminPassword;
        }

        $admin->forceFill($attributes)->save();
    }
}
