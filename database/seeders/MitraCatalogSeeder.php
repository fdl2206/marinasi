<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MitraCatalogSeeder extends Seeder
{
    private const CATEGORIES = [
        '1. Layanan Servis, Perbaikan & Pemeliharaan IT',
        '2. Layanan Servis Printer, Fotokopi & Peralatan Kantor',
        '3. Jasa Teknik, AC, Kelistrikan & Fasilitas',
        '4. Perangkat Keras, Komponen & Aksesoris PC/Laptop',
        '5. Perangkat Jaringan (Networking) & Komunikasi',
        '6. Printer, Mesin Kantor, Suku Cadang & Tinta/Toner',
        '7. Software & Lisensi',
        '8. Kelistrikan, Baterai, Perkakas & Pelumas',
        '9. Perlengkapan Kantor & Keamanan',
        '10. Lainnya',
    ];

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $activeItems = require __DIR__.'/data/mitra_catalog_active.php';
        $draftItems = require __DIR__.'/data/mitra_catalog_drafts.php';

        DB::transaction(function () use ($activeItems, $draftItems): void {
            $categoryIdsByName = [];

            foreach (self::CATEGORIES as $name) {
                $category = Category::firstOrCreate(
                    ['name' => $name],
                    ['is_active' => true],
                );

                $categoryIdsByName[$name] = $category->id;
            }

            // Seed active priced items before drafts so exact-name overlaps stay active without duplicate draft rows.
            foreach ([...$activeItems, ...$draftItems] as $item) {
                $categoryId = $categoryIdsByName[$item['category']]
                    ??= Category::firstOrCreate(['name' => $item['category']], ['is_active' => true])->id;

                Product::firstOrCreate(
                    ['category_id' => $categoryId, 'name' => $item['name']],
                    [
                        'type' => $item['type'],
                        'sku' => null,
                        'description' => $item['description'] ?? null,
                        'specifications' => $item['specifications'] ?? null,
                        'price' => $item['price'],
                        'stock_quantity' => null,
                        'stock_unit' => $item['stock_unit'] ?? ($item['type'] === 'service' ? 'Paket' : 'Unit'),
                        'moq' => null,
                        'is_active' => (bool) ($item['is_active'] ?? false),
                    ],
                );
            }
        });
    }
}
