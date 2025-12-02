// This file defines TypeScript types and interfaces used in the project.

export interface Service {
    id: string;
    icon: string;
    title: string;
    description: string;
    features: string[];
    price: number;
    unit: string;
    category: string;
    isActive: boolean;
    promotion?: {
        percentage: number;
        endDate: string;
    };
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category_id: string;
    image_url: string;
    is_active: boolean;
    created_at: string;
    categories?: {
        name: string;
    };
}

export interface Category {
    id: string;
    name: string;
    description: string;
    image_url: string;
    created_at: string;
}

export interface Order {
    id: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    customer_address: string;
    total_amount: number;
    status: 'pending' | 'confirmed' | 'processing' | 'completed' | 'cancelled';
    notes: string;
    created_at: string;
    order_items?: OrderItem[];
}

export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    price: number;
    options: any;
    products?: {
        name: string;
        image_url: string;
    };
}

export interface Message {
    id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface GalleryItem {
    id: string;
    title: string;
    image_url: string;
    category: string;
    created_at: string;
}

export interface Admin {
    id: string;
    email: string;
    name: string;
}