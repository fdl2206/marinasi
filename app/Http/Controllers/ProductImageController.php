<?php

namespace App\Http\Controllers;

use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProductImageController extends Controller
{
    public function show(Request $request, ProductImage $productImage): StreamedResponse
    {
        $productImage->loadMissing('product.category');
        $product = $productImage->product;
        $isPubliclyVisible = $product && $product->is_active && $product->category && $product->category->is_active;

        abort_unless($isPubliclyVisible || ($request->user()?->can('access-seller') ?? false), 404);

        $disk = ProductImage::storageDisk();
        abort_unless(Storage::disk($disk)->exists($productImage->path), 404);

        return Storage::disk($disk)->response($productImage->path, null, [
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
}
