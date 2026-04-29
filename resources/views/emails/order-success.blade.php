<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pembayaran Berhasil</title>
    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.6;
            color: #1a1a1a;
            margin: 0;
            padding: 0;
            background-color: #f9fafb;
        }
        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .header {
            background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
            padding: 40px 20px;
            text-align: center;
            color: #ffffff;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: -0.025em;
        }
        .content {
            padding: 40px;
        }
        .greeting {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 16px;
        }
        .message {
            color: #4b5563;
            margin-bottom: 32px;
        }
        .order-summary {
            background-color: #f3f4f6;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 32px;
        }
        .order-summary h2 {
            margin-top: 0;
            font-size: 16px;
            font-weight: 600;
            color: #111827;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 12px;
            margin-bottom: 16px;
        }
        .item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
        }
        .item-name {
            color: #374151;
        }
        .item-price {
            font-weight: 600;
            color: #111827;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            margin-top: 16px;
            padding-top: 16px;
            border-top: 1px solid #e5e7eb;
        }
        .total-label {
            font-size: 18px;
            font-weight: 700;
            color: #111827;
        }
        .total-value {
            font-size: 18px;
            font-weight: 700;
            color: #4f46e5;
        }
        .footer {
            text-align: center;
            padding: 24px;
            background-color: #f9fafb;
            color: #6b7280;
            font-size: 14px;
        }
        .button {
            display: inline-block;
            background-color: #4f46e5;
            color: #ffffff;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            margin-top: 24px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Loka Coffee</h1>
        </div>
        <div class="content">
            <p class="greeting">Halo, {{ $order->customer_name }}!</p>
            <p class="message">Terima kasih atas pesanan Anda. Kami telah menerima pembayaran Anda dan pesanan Anda sedang diproses.</p>
            
            <div class="order-summary">
                <h2>Ringkasan Pesanan #{{ $order->id }}</h2>
                @foreach($order->items as $item)
                <div class="item">
                    <span class="item-name">{{ $item->product->name }} (x{{ $item->quantity }})</span>
                    <span class="item-price">Rp {{ number_format($item->price * $item->quantity, 0, ',', '.') }}</span>
                </div>
                @endforeach
                
                <div class="total-row">
                    <span class="total-label">Total Pembayaran</span>
                    <span class="total-value">Rp {{ number_format($order->grand_total, 0, ',', '.') }}</span>
                </div>
            </div>

            <p class="message">Anda dapat memantau status pesanan Anda melalui dashboard akun Anda.</p>
            
            <div style="text-align: center;">
                <a href="{{ config('app.url') }}/orders" class="button">Lihat Pesanan Saya</a>
            </div>
        </div>
        <div class="footer">
            &copy; {{ date('Y') }} Loka Coffee. All rights reserved.<br>
            Jl. Contoh No. 123, Indonesia
        </div>
    </div>
</body>
</html>
