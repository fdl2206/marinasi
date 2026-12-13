<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProductImageMediaTest extends TestCase
{
    use RefreshDatabase;

    public function test_active_product_image_is_served_for_guests_and_buyers(): void
    {
        Storage::fake('public');

        $category = Category::factory()->create(['is_active' => true]);
        $product = Product::factory()->for($category)->create(['is_active' => true]);
        $image = ProductImage::factory()->for($product)->create(['path' => 'products/active.png']);
        Storage::disk('public')->put($image->path, 'image-content');

        $this->get('/media/product-images/'.$image->id)->assertOk();

        $this->actingAs(User::factory()->create())
            ->get('/media/product-images/'.$image->id)
            ->assertOk();
    }

    public function test_missing_physical_file_returns_404(): void
    {
        Storage::fake('public');

        $category = Category::factory()->create(['is_active' => true]);
        $product = Product::factory()->for($category)->create(['is_active' => true]);
        $image = ProductImage::factory()->for($product)->create(['path' => 'products/missing.png']);

        $this->get('/media/product-images/'.$image->id)->assertNotFound();

        $this->actingAs(User::factory()->seller()->create())
            ->get('/media/product-images/'.$image->id)
            ->assertNotFound();
    }

    public function test_inactive_product_and_inactive_category_images_are_hidden_from_public_but_visible_to_seller(): void
    {
        Storage::fake('public');

        $activeCategory = Category::factory()->create(['is_active' => true]);
        $inactiveProduct = Product::factory()->for($activeCategory)->create(['is_active' => false]);
        $inactiveProductImage = ProductImage::factory()->for($inactiveProduct)->create(['path' => 'products/inactive-product.png']);
        Storage::disk('public')->put($inactiveProductImage->path, 'image-content');

        $inactiveCategory = Category::factory()->create(['is_active' => false]);
        $productInInactiveCategory = Product::factory()->for($inactiveCategory)->create(['is_active' => true]);
        $inactiveCategoryImage = ProductImage::factory()->for($productInInactiveCategory)->create(['path' => 'products/inactive-category.png']);
        Storage::disk('public')->put($inactiveCategoryImage->path, 'image-content');

        $buyer = User::factory()->create();
        $seller = User::factory()->seller()->create();
        $urls = [
            '/media/product-images/'.$inactiveProductImage->id,
            '/media/product-images/'.$inactiveCategoryImage->id,
        ];

        foreach ($urls as $url) {
            $this->get($url)->assertNotFound();
        }

        $this->actingAs($buyer);
        foreach ($urls as $url) {
            $this->get($url)->assertNotFound();
        }

        $this->actingAs($seller);
        foreach ($urls as $url) {
            $this->get($url)->assertOk();
        }
    }

    public function test_product_image_url_returns_relative_media_route_for_local_disk(): void
    {
        config([
            'app.url' => 'http://different-origin.test:8080',
            'filesystems.product_images_disk' => 'public',
        ]);

        $image = ProductImage::factory()->create(['path' => 'products/local.png']);

        $this->assertSame('/media/product-images/'.$image->id, $image->url);
        $this->assertSame(route('media.product-images.show', $image, false), $image->url);
    }
}
