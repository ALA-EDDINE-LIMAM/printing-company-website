import { supabase } from '../lib/supabase';

// ============ PRODUITS ============
export const getProducts = async () => {
    const { data, error } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('is_active', true);
    
    if (error) throw error;
    return data;
};

export const getProductById = async (id: string) => {
    const { data, error } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', id)
        .single();
    
    if (error) throw error;
    return data;
};

// ============ CATÉGORIES ============
export const getCategories = async () => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
    
    if (error) throw error;
    return data;
};

// ============ COMMANDES ============
export const createOrder = async (orderData: {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    customer_address?: string;
    total_amount: number;
    notes?: string;
}, items: Array<{
    id: string;
    quantity: number;
    price: number;
    options?: any;
}>) => {
    // Créer la commande
    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
            ...orderData,
            status: 'pending'
        })
        .select()
        .single();
    
    if (orderError) throw orderError;

    // Créer les items de la commande
    // Vérifier si l'ID est un UUID valide
    const isValidUUID = (id: string) => {
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        return uuidRegex.test(id);
    };

    const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: isValidUUID(item.id) ? item.id : null,  // null si pas un UUID valide
        quantity: item.quantity,
        price: item.price,
        options: item.options || null
    }));

    const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

    if (itemsError) throw itemsError;

    return order;
};

export const getOrders = async () => {
    const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*, products(name, image_url))')
        .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
};

export const getOrderById = async (id: string) => {
    const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*, products(name, image_url, price))')
        .eq('id', id)
        .single();
    
    if (error) throw error;
    return data;
};

export const updateOrderStatus = async (orderId: string, status: string) => {
    const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId)
        .select()
        .single();
    
    if (error) throw error;
    return data;
};

export const deleteOrder = async (id: string) => {
    const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', id);
    
    if (error) throw error;
};

// ============ MESSAGES ============
export const sendMessage = async (messageData: {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
}) => {
    const { data, error } = await supabase
        .from('messages')
        .insert(messageData)
        .select()
        .single();
    
    if (error) throw error;
    return data;
};

export const getMessages = async () => {
    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
};

export const markMessageAsRead = async (id: string) => {
    const { error } = await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('id', id);
    
    if (error) throw error;
};

export const deleteMessage = async (id: string) => {
    const { error } = await supabase
        .from('messages')
        .delete()
        .eq('id', id);
    
    if (error) throw error;
};

// ============ STATISTIQUES DASHBOARD ============
export const getDashboardStats = async () => {
    const [ordersResult, productsResult, messagesResult] = await Promise.all([
        supabase.from('orders').select('id, total_amount, status', { count: 'exact' }),
        supabase.from('products').select('id', { count: 'exact' }).eq('is_active', true),
        supabase.from('messages').select('id, is_read', { count: 'exact' })
    ]);

    const orders = ordersResult.data || [];
    const unreadMessages = (messagesResult.data || []).filter(m => !m.is_read).length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;

    return {
        totalOrders: ordersResult.count || 0,
        pendingOrders,
        totalProducts: productsResult.count || 0,
        unreadMessages,
        totalRevenue: orders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0)
    };
};