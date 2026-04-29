<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';

use App\Models\ProductImage;

$images = ProductImage::all();
foreach ($images as $img) {
    echo "ID: {$img->id}, Product ID: {$img->product_id}, URL: {$img->image_url}\n";
}
