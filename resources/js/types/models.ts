export interface Category {
    id: number;
    name: string;
    slug: string;
    icon_url: string | null;
    sort_order: number | null;
    created_at: string;
    updated_at: string;
}

export interface Product {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string | null;
    base_price: string;
    is_available: boolean;
    is_bestseller: boolean;
    created_at: string;
    updated_at: string;
    category?: Category;
    images?:ProductImage[];
    variants?: ProductVariant[];
}

export interface ProductImage
{
    id:number;
    product_id:number;
    image_url:string;
    alt_text:string;
    is_primary:boolean;
    sort_order:number;
    created_at:string;
    updated_at:string;
}

export interface ProductVariant {
    id: number;
    product_id: number;
    name: string;
    price_adjustment: string;
    is_available: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}



export interface Seat {
    id: number;
    code: string;
    row: string;
    number: number;
    section: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface BookingPackage {
    id: number;
    name: string;
    label: string;
    description: string | null;
    duration_hour: string;
    min_person: number;
    max_person: number;
    max_capacity: number;
    price_per_pax: string;
    is_popular: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Booking {
    id: number;
    user_id: number;
    package_id: number;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    booking_date: string;
    booking_time: string;
    num_persons: number;
    total_price: string;
    notes: string | null;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    payment_method: string | null;
    payment_proof: string | null;
    user?: {
        name: string;
        email: string;
    };
    package?: BookingPackage;
    created_at: string;
    updated_at: string;
}

export interface Order {
    id: number;
    user_id: number;
    order_type: 'dine-in' | 'take-away' | 'delivery';
    delivery_address: string | null;
    subtotal: string;
    discount_amount: string;
    total_price: string;
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    payment_method: string | null;
    payment_proof: string | null;
    discount_id: number | null;
    seat_type: string | null;
    tax_amount: string;
    service_fee: string;
    grand_total: string;
    notes: string | null;
    user?: {
        name: string;
        email: string;
    };
    discount?: {
        code: string;
        discount_value: number;
    };
    items?: OrderItem[];
    order_seats?: OrderSeat[];
    created_at: string;
    updated_at: string;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: string;
    notes: string | null;
    product?: Product;
    variants?: OrderVariant[];
    toppings?: OrderTopping[];
}

export interface OrderVariant {
    id: number;
    order_item_id: number;
    variant_id: number;
    name: string;
    price: string;
}

export interface OrderTopping {
    id: number;
    order_item_id: number;
    topping_id: number;
    name: string;
    price: string;
}

export interface OrderSeat {
    id: number;
    order_id: number;
    seat_id: number;
    seat?: Seat;
}

export interface Discount {
    id: number;
    code: string;
    type: 'fixed' | 'percentage';
    value: string;
    min_order: string;
    max_discount: string | null;
    usage_limit: number | null;
    used_count: number;
    starts_at: string | null;
    expires_at: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface BlogTag {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at: string;
}

export interface BlogPost {
    id: number;
    author_id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    thumbnail_url: string | null;
    is_published: boolean;
    published_at: string | null;
    created_at: string;
    updated_at: string;
    author?: {
        id: number;
        name: string;
    };
    tags?: BlogTag[];
}
