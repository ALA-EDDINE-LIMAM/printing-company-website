import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
}

interface Service {
    id: number;
    name: string;
    description: string;
    price: number;
    icon: string;
}

interface Order {
    id: number;
    customerName: string;
    email: string;
    phone: string;
    items: { name: string; quantity: number; price: number }[];
    total: number;
    status: string;
    date: string;
}

interface Message {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    read: boolean;
    date: string;
}

interface GalleryItem {
    id: number;
    title: string;
    image: string;
    category: string;
    date: string;
}

interface Admin {
    id: number;
    username: string;
    email: string;
}

interface AdminContextType {
    admin: Admin | null;
    isAuthenticated: boolean;
    products: Product[];
    services: Service[];
    orders: Order[];
    messages: Message[];
    gallery: GalleryItem[];
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    register: (username: string, email: string, password: string) => Promise<boolean>;
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (id: number, product: Partial<Product>) => void;
    deleteProduct: (id: number) => void;
    addService: (service: Omit<Service, 'id'>) => void;
    updateService: (id: number, service: Partial<Service>) => void;
    deleteService: (id: number) => void;
    updateOrderStatus: (id: number, status: string) => void;
    markMessageAsRead: (id: number) => void;
    deleteMessage: (id: number) => void;
    addGalleryItem: (item: Omit<GalleryItem, 'id' | 'date'>) => void;
    deleteGalleryItem: (id: number) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [admin, setAdmin] = useState<Admin | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [products, setProducts] = useState<Product[]>([
        { id: 1, name: 'Cartes de visite', description: 'Cartes de visite professionnelles', price: 25, category: 'Impression', image: '🃏' },
        { id: 2, name: 'Flyers A5', description: 'Flyers publicitaires format A5', price: 35, category: 'Impression', image: '📄' },
        { id: 3, name: 'Affiches A3', description: 'Affiches grand format A3', price: 15, category: 'Impression', image: '🖼️' },
    ]);

    const [services, setServices] = useState<Service[]>([
        { id: 1, name: 'Impression numérique', description: 'Impression haute qualité pour tous vos documents', price: 10, icon: '🖨️' },
        { id: 2, name: 'Design graphique', description: 'Création de logos, affiches et supports visuels', price: 50, icon: '🎨' },
        { id: 3, name: 'Reliure', description: 'Reliure professionnelle pour vos documents', price: 5, icon: '📚' },
    ]);

    const [orders, setOrders] = useState<Order[]>([
        {
            id: 1,
            customerName: 'Ahmed Ben Ali',
            email: 'ahmed@email.com',
            phone: '12345678',
            items: [{ name: 'Cartes de visite', quantity: 100, price: 25 }],
            total: 25,
            status: 'pending',
            date: '2025-12-01'
        },
        {
            id: 2,
            customerName: 'Fatma Trabelsi',
            email: 'fatma@email.com',
            phone: '87654321',
            items: [{ name: 'Flyers A5', quantity: 500, price: 35 }],
            total: 35,
            status: 'processing',
            date: '2025-11-30'
        }
    ]);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            name: 'Mohamed Salem',
            email: 'mohamed@email.com',
            subject: 'Demande de devis',
            message: 'Bonjour, je souhaite un devis pour 1000 cartes de visite.',
            read: false,
            date: '2025-12-01'
        }
    ]);

    const [gallery, setGallery] = useState<GalleryItem[]>([
        { id: 1, title: 'Cartes de visite luxe', image: '🃏', category: 'Cartes de visite', date: '2025-11-15' },
        { id: 2, title: 'Brochure entreprise', image: '📖', category: 'Brochures', date: '2025-11-10' },
    ]);

    useEffect(() => {
        const savedAdmin = localStorage.getItem('admin');
        if (savedAdmin) {
            setAdmin(JSON.parse(savedAdmin));
            setIsAuthenticated(true);
        }
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        if (email && password.length >= 6) {
            const adminData = { id: 1, username: 'Admin', email };
            setAdmin(adminData);
            setIsAuthenticated(true);
            localStorage.setItem('admin', JSON.stringify(adminData));
            return true;
        }
        return false;
    };

    const logout = () => {
        setAdmin(null);
        setIsAuthenticated(false);
        localStorage.removeItem('admin');
    };

    const register = async (username: string, email: string, password: string): Promise<boolean> => {
        if (username && email && password.length >= 6) {
            const adminData = { id: Date.now(), username, email };
            setAdmin(adminData);
            setIsAuthenticated(true);
            localStorage.setItem('admin', JSON.stringify(adminData));
            return true;
        }
        return false;
    };

    const addProduct = (product: Omit<Product, 'id'>) => {
        setProducts([...products, { ...product, id: Date.now() }]);
    };

    const updateProduct = (id: number, updatedProduct: Partial<Product>) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
    };

    const deleteProduct = (id: number) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const addService = (service: Omit<Service, 'id'>) => {
        setServices([...services, { ...service, id: Date.now() }]);
    };

    const updateService = (id: number, updatedService: Partial<Service>) => {
        setServices(services.map(s => s.id === id ? { ...s, ...updatedService } : s));
    };

    const deleteService = (id: number) => {
        setServices(services.filter(s => s.id !== id));
    };

    const updateOrderStatus = (id: number, status: string) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    };

    const markMessageAsRead = (id: number) => {
        setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
    };

    const deleteMessage = (id: number) => {
        setMessages(messages.filter(m => m.id !== id));
    };

    const addGalleryItem = (item: Omit<GalleryItem, 'id' | 'date'>) => {
        setGallery([...gallery, { ...item, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
    };

    const deleteGalleryItem = (id: number) => {
        setGallery(gallery.filter(g => g.id !== id));
    };

    return (
        <AdminContext.Provider value={{
            admin,
            isAuthenticated,
            products,
            services,
            orders,
            messages,
            gallery,
            login,
            logout,
            register,
            addProduct,
            updateProduct,
            deleteProduct,
            addService,
            updateService,
            deleteService,
            updateOrderStatus,
            markMessageAsRead,
            deleteMessage,
            addGalleryItem,
            deleteGalleryItem
        }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = (): AdminContextType => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within AdminProvider');
    }
    return context;
};