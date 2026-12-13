<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class ProductImage extends Model
{
    protected $appends = ['url'];

    public static function storageDisk(): string
    {
        return (string) config('filesystems.product_images_disk', 'public');
    }

    public function getUrlAttribute(): string
    {
        if (str_starts_with($this->path, 'http://') || str_starts_with($this->path, 'https://')) {
            return $this->path;
        }

        $disk = self::storageDisk();
        $driver = config("filesystems.disks.{$disk}.driver");

        if ($driver === 'local' && $this->exists) {
            return route('media.product-images.show', $this, false);
        }

        return Storage::disk($disk)->url($this->path);
    }

    /** @use HasFactory<\\Database\\Factories\\ProductImageFactory> */
    use HasFactory;

    protected $fillable = [
        'product_id',
        'path',
        'alt_text',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
        ];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
