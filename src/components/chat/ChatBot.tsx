import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

const botResponses: { [key: string]: string } = {
    'bonjour': 'Bonjour ! 👋 Bienvenue chez Imprimerie La Sirène à Kélibia. Comment puis-je vous aider ?',
    'salut': 'Salut ! 👋 Comment puis-je vous aider aujourd\'hui ?',
    'prix': 'Nos prix varient selon le produit. Par exemple :\n• Cartes de visite : à partir de 25 DT\n• Flyers A5 : à partir de 40 DT\n• Cachets : à partir de 15 DT\n\nVoulez-vous un devis personnalisé ?',
    'devis': 'Pour obtenir un devis gratuit, vous pouvez :\n1. Visiter notre page "Devis" 📋\n2. Nous appeler au 52 908 071\n3. Passer nous voir à Kélibia\n\nQue souhaitez-vous imprimer ?',
    'livraison': 'Nous sommes situés à Kélibia ! 🚚\n• Retrait sur place gratuit\n• Livraison Kélibia et environs disponible\n\nPassez nous voir: Rue Mongi Slim, Kélibia 8090',
    'adresse': '📍 Notre adresse:\nRue Mongi Slim, Kélibia 8090\n\n🗺️ Code Plus: R3VQ+7F Kélibia\n\nVous pouvez nous trouver facilement sur Google Maps !',
    'carte': 'Nos cartes de visite sont imprimées sur papier 350g de qualité premium. Pack de 100 à partir de 25 DT. Voulez-vous commander ?',
    'flyer': 'Nos flyers sont disponibles en plusieurs formats (A5, A4, A3). Pack de 500 flyers A5 à partir de 40 DT. Intéressé ?',
    'cachet': 'Nous proposons des cachets auto-encreurs personnalisés à partir de 15 DT. Rond, rectangulaire ou ovale selon vos besoins.',
    'facture': 'Nos carnets de factures personnalisées (50 feuilles) sont à 18 DT. Avec votre logo et informations.',
    'invitation': 'Pack de 50 cartes d\'invitation personnalisées à partir de 30 DT. Mariage, anniversaire, événement professionnel...',
    'horaire': 'Nous sommes ouverts :\n📅 Lundi - Vendredi : 8h - 18h\n📅 Samedi : 8h - 13h\n📅 Dimanche : Fermé\n\n📍 Rue Mongi Slim, Kélibia 8090',
    'contact': 'Vous pouvez nous contacter :\n📞 Tél : 52 908 071\n📍 Adresse : Rue Mongi Slim, Kélibia 8090\n🗺️ Google Maps : R3VQ+7F Kélibia',
    'telephone': '📞 Notre numéro : 52 908 071\nN\'hésitez pas à nous appeler !',
    'kelibia': 'Oui, nous sommes situés à Kélibia ! 📍\nRue Mongi Slim, Kélibia 8090\n\nVenez nous rendre visite !',
    'merci': 'Avec plaisir ! 😊 N\'hésitez pas si vous avez d\'autres questions. À bientôt chez Imprimerie La Sirène !',
    'aide': 'Je peux vous aider avec :\n• 💰 Informations sur les prix\n• 📋 Demande de devis\n• 📍 Adresse et itinéraire\n• 📞 Numéro de téléphone\n• ⏰ Horaires d\'ouverture\n\nQue souhaitez-vous savoir ?'
};

const ChatBot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: 'Bonjour ! 👋 Je suis l\'assistant virtuel d\'Imprimerie La Sirène à Kélibia. Comment puis-je vous aider ?',
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const findBotResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase();
        
        for (const [keyword, response] of Object.entries(botResponses)) {
            if (lowerMessage.includes(keyword)) {
                return response;
            }
        }

        if (lowerMessage.includes('imprim') || lowerMessage.includes('command')) {
            return 'Nous proposons plusieurs services d\'impression. Que souhaitez-vous imprimer ? (cartes de visite, flyers, brochures, cachets, factures, invitations...)';
        }

        if (lowerMessage.includes('combien') || lowerMessage.includes('coût') || lowerMessage.includes('tarif')) {
            return botResponses['prix'];
        }

        if (lowerMessage.includes('où') || lowerMessage.includes('situé') || lowerMessage.includes('trouver')) {
            return botResponses['adresse'];
        }

        return 'Je ne suis pas sûr de comprendre. Pouvez-vous reformuler ? 🤔\n\nTapez "aide" pour voir ce que je peux faire pour vous.\n\nOu appelez-nous au 52 908 071 !';
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const botResponse: Message = {
                id: Date.now() + 1,
                text: findBotResponse(inputValue),
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1000 + Math.random() * 1000);
    };

    const quickReplies = ['Prix', 'Devis', 'Adresse', 'Téléphone', 'Horaires'];

    const handleQuickReply = (reply: string) => {
        const userMessage: Message = {
            id: Date.now(),
            text: reply,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        setTimeout(() => {
            const botResponse: Message = {
                id: Date.now() + 1,
                text: findBotResponse(reply),
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <>
            <button 
                className={`chat-toggle ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Ouvrir le chat"
            >
                {isOpen ? '✕' : '💬'}
            </button>

            <div className={`chat-window ${isOpen ? 'open' : ''}`}>
                <div className="chat-header">
                    <div className="chat-header-info">
                        <div className="chat-avatar">🧜‍♀️</div>
                        <div>
                            <h4>Imprimerie La Sirène</h4>
                            <span className="online-status">● En ligne</span>
                        </div>
                    </div>
                    <button className="chat-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                <div className="chat-messages">
                    {messages.map(message => (
                        <div key={message.id} className={`message ${message.sender}`}>
                            <div className="message-content">
                                {message.text.split('\n').map((line, i) => (
                                    <React.Fragment key={i}>
                                        {line}
                                        {i < message.text.split('\n').length - 1 && <br />}
                                    </React.Fragment>
                                ))}
                            </div>
                            <span className="message-time">
                                {message.timestamp.toLocaleTimeString('fr-FR', { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                })}
                            </span>
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="message bot">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="quick-replies">
                    {quickReplies.map(reply => (
                        <button 
                            key={reply} 
                            onClick={() => handleQuickReply(reply)}
                            className="quick-reply-btn"
                        >
                            {reply}
                        </button>
                    ))}
                </div>

                <form className="chat-input-form" onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Tapez votre message..."
                        className="chat-input"
                    />
                    <button type="submit" className="chat-send" disabled={!inputValue.trim()}>
                        ➤
                    </button>
                </form>
            </div>
        </>
    );
};

export default ChatBot;