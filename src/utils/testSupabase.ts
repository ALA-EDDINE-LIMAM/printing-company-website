import { supabase } from '../lib/supabase';

export const testConnection = async () => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .limit(1);
        
        if (error) {
            console.error('❌ Erreur Supabase:', error.message);
            return false;
        }
        
        console.log('✅ Connexion Supabase OK:', data);
        return true;
    } catch (err) {
        console.error('❌ Erreur:', err);
        return false;
    }
};