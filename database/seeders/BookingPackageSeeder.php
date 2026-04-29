<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookingPackageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $packages = [
            [
                'name' => 'Coffee 101',
                'label' => 'Pemula',
                'description' => "• Pengenalan jenis biji kopi Nusantara\n• Demo & praktik metode seduh V60\n• Cupping session bersama barista\n• Sertifikat digital keikutsertaan",
                'duration_hour' => 2.0,
                'min_person' => 5,
                'max_person' => 15,
                'max_capacity' => 15,
                'price_per_pax' => 250000,
                'is_popular' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Latte Art Basic',
                'label' => 'Populer',
                'description' => "• Teknik steam susu yang benar\n• Free pour dasar: heart & tulip\n• Latihan langsung di mesin espresso\n• Satu sesi foto produk bareng barista",
                'duration_hour' => 3.0,
                'min_person' => 5,
                'max_person' => 10,
                'max_capacity' => 10,
                'price_per_pax' => 350000,
                'is_popular' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Private Gathering',
                'label' => 'Korporat',
                'description' => "• Sewa ruang eksklusif Loka Coffee\n• Paket kopi & snack all-in\n• Dekorasi tema sesuai kebutuhan\n• Dokumentasi foto & video acara",
                'duration_hour' => 0, // Flexible
                'min_person' => 10,
                'max_person' => 30,
                'max_capacity' => 30,
                'price_per_pax' => 5000000 / 10, // Base price 5jt for 10 people
                'is_popular' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Coffee & Snack Pairing',
                'label' => 'Unik',
                'description' => "• Cicipi 4 varian kopi single origin\n• Panduan pairing kopi & makanan ringan\n• Resep take-home signature coffee\n• Welcome drink & light snack box",
                'duration_hour' => 2.5,
                'min_person' => 5,
                'max_person' => 20,
                'max_capacity' => 20,
                'price_per_pax' => 300000,
                'is_popular' => false,
                'is_active' => true,
            ],
        ];

        foreach ($packages as $package) {
            \App\Models\BookingPackage::create($package);
        }
    }
}
