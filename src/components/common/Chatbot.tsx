import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

interface Message {
    id: number;
    text: string;
    isBot: boolean;
    time: string;
    hasMap?: boolean;
}

const quickReplies = [
    { text: "📋 Nos services", value: "services" },
    { text: "💰 Tarifs", value: "tarifs" },
    { text: "📍 Adresse", value: "adresse" },
    { text: "⏰ Horaires", value: "horaires" },
    { text: "📞 Contact", value: "contact" },
];

const botResponses: { [key: string]: string } = {
    services: `Nous proposons plusieurs services d'impression :

🎴 **Cartes de visite** - À partir de 25 DT
📄 **Flyers & Brochures** - À partir de 40 DT
🔖 **Cachets personnalisés** - À partir de 15 DT
📋 **Factures & Documents** - À partir de 18 DT
🖼️ **Affiches & Posters** - À partir de 8 DT
📚 **Reliure & Finition** - À partir de 5 DT

Que souhaitez-vous commander ?`,

    tarifs: `Voici nos tarifs de base :

🎴 Cartes de visite : **25 DT** / pack de 100
📄 Flyers A5 : **40 DT** / pack de 500
🔖 Cachets : **15 DT** / pièce
📋 Carnets factures : **18 DT** / carnet
🖼️ Affiches A3 : **8 DT** / pièce
📚 Reliure : **5 DT** / pièce

Les prix peuvent varier selon les options. Contactez-nous pour un devis personnalisé !`,

    adresse: `📍 **Notre adresse :**

Imprimerie La Sirène
Rue Mongi Slim
Kélibia 8090, Tunisie

🗺️ Cliquez sur le bouton ci-dessous pour voir sur la carte !`,

    horaires: `⏰ **Nos horaires d'ouverture :**

📅 Lundi - Vendredi : 8h00 - 18h00
📅 Samedi : 8h00 - 13h00
📅 Dimanche : Fermé

Nous vous accueillons avec plaisir !`,

    contact: `📞 **Contactez-nous :**

📱 Téléphone : **52 908 071**
📧 Email : contact@sirene-imprimerie.tn
📍 Adresse : Rue Mongi Slim, Kélibia 8090

Nous répondons généralement sous 24h !`,

    bonjour: `Bonjour ! 👋 Bienvenue chez Imprimerie La Sirène !

Je suis votre assistant virtuel. Comment puis-je vous aider aujourd'hui ?`,

    merci: `Avec plaisir ! 😊 

N'hésitez pas si vous avez d'autres questions. Bonne journée !`,

    commande: `Pour passer une commande, vous pouvez :

1️⃣ Visiter notre page **Services** et ajouter des articles au panier
2️⃣ Nous appeler au **52 908 071**
3️⃣ Passer directement à notre boutique

Nous acceptons les fichiers PDF, JPG, PNG, AI et PSD.`,

    default: `Je suis désolé, je n'ai pas compris votre question. 🤔

Vous pouvez me demander des informations sur :
• Nos services et produits
• Nos tarifs
• Notre adresse et horaires
• Comment passer commande

Ou contactez-nous directement au **52 908 071** !`
};

// Lien Google Maps pour Kélibia
const GOOGLE_MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Imprimerie+La+Sirène+Rue+Mongi+Slim+Kélibia+8090+Tunisie";

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Bonjour ! 👋 Bienvenue chez Imprimerie La Sirène ! Comment puis-je vous aider ?",
            isBot: true,
            time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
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

    const getCurrentTime = () => {
        return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    };

    const isAddressQuery = (input: string): boolean => {
        const lowerInput = input.toLowerCase();
        return lowerInput.includes('adresse') || 
               lowerInput.includes('où') || 
               lowerInput.includes('localisation') || 
               lowerInput.includes('trouver') ||
               lowerInput.includes('map') ||
               lowerInput.includes('carte') ||
               lowerInput.includes('emplacement') ||
               lowerInput.includes('situé');
    };

    const getBotResponse = (input: string): { text: string; hasMap: boolean } => {
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('bonjour') || lowerInput.includes('salut') || lowerInput.includes('hello')) {
            return { text: botResponses.bonjour, hasMap: false };
        }
        if (lowerInput.includes('merci') || lowerInput.includes('thanks')) {
            return { text: botResponses.merci, hasMap: false };
        }
        if (lowerInput.includes('service') || lowerInput.includes('produit') || lowerInput.includes('impression')) {
            return { text: botResponses.services, hasMap: false };
        }
        if (lowerInput.includes('prix') || lowerInput.includes('tarif') || lowerInput.includes('coût') || lowerInput.includes('combien')) {
            return { text: botResponses.tarifs, hasMap: false };
        }
        if (isAddressQuery(lowerInput)) {
            return { text: botResponses.adresse, hasMap: true };
        }
        if (lowerInput.includes('horaire') || lowerInput.includes('ouvert') || lowerInput.includes('heure') || lowerInput.includes('fermé')) {
            return { text: botResponses.horaires, hasMap: false };
        }
        if (lowerInput.includes('contact') || lowerInput.includes('téléphone') || lowerInput.includes('appeler') || lowerInput.includes('email')) {
            return { text: botResponses.contact, hasMap: false };
        }
        if (lowerInput.includes('commande') || lowerInput.includes('commander') || lowerInput.includes('acheter')) {
            return { text: botResponses.commande, hasMap: false };
        }
        if (lowerInput.includes('carte') && lowerInput.includes('visite')) {
            return { text: "🎴 Nos cartes de visite sont imprimées sur papier premium 350g avec finition brillante, mate ou soft-touch. Prix : **25 DT** pour 100 cartes. Ajoutez-les à votre panier depuis la page Services !", hasMap: false };
        }
        if (lowerInput.includes('flyer') || lowerInput.includes('brochure')) {
            return { text: "📄 Nous proposons des flyers formats A4, A5 et A6 sur papier couché. Prix à partir de **40 DT** pour 500 exemplaires. Pliage inclus !", hasMap: false };
        }
        if (lowerInput.includes('cachet') || lowerInput.includes('tampon')) {
            return { text: "🔖 Cachets personnalisés auto-encreurs de qualité professionnelle. Prix : **15 DT** la pièce. Livraison rapide !", hasMap: false };
        }

        return { text: botResponses.default, hasMap: false };
    };

    const handleQuickReply = (value: string) => {
        const userMessage: Message = {
            id: messages.length + 1,
            text: quickReplies.find(r => r.value === value)?.text || value,
            isBot: false,
            time: getCurrentTime()
        };

        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        setTimeout(() => {
            const hasMap = value === 'adresse';
            const botMessage: Message = {
                id: messages.length + 2,
                text: botResponses[value] || botResponses.default,
                isBot: true,
                time: getCurrentTime(),
                hasMap: hasMap
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1000);
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: messages.length + 1,
            text: inputValue,
            isBot: false,
            time: getCurrentTime()
        };

        setMessages(prev => [...prev, userMessage]);
        const userInput = inputValue;
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const response = getBotResponse(userInput);
            const botMessage: Message = {
                id: messages.length + 2,
                text: response.text,
                isBot: true,
                time: getCurrentTime(),
                hasMap: response.hasMap
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1200);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    const openGoogleMaps = () => {
        window.open(GOOGLE_MAPS_LINK, '_blank');
    };

    return (
        <>
            {/* Chat Button */}
            <button 
                className={`chatbot-button ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Ouvrir le chat"
            >
                {isOpen ? '✕' : '💬'}
                {!isOpen && <span className="chat-badge">1</span>}
            </button>

            {/* Chat Window */}
            <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
                {/* Header */}
                <div className="chatbot-header">
                    <div className="chatbot-header-info">
                        <div className="chatbot-avatar">🖨️</div>
                        <div>
                            <h3>Imprimerie La Sirène</h3>
                            <span className="status">
                                <span className="status-dot"></span>
                                En ligne
                            </span>
                        </div>
                    </div>
                    <button className="chatbot-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                {/* Messages */}
                <div className="chatbot-messages">
                    {messages.map(message => (
                        <div 
                            key={message.id} 
                            className={`message ${message.isBot ? 'bot' : 'user'}`}
                        >
                            {message.isBot && <span className="message-avatar">🖨️</span>}
                            <div className="message-content">
                                <div 
                                    className="message-text"
                                    dangerouslySetInnerHTML={{ 
                                        __html: message.text
                                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                            .replace(/\n/g, '<br/>') 
                                    }}
                                />
                                {/* Bouton Google Maps */}
                                {message.hasMap && (
                                    <button className="map-button" onClick={openGoogleMaps}>
                                        🗺️ Voir sur Google Maps
                                    </button>
                                )}
                                <span className="message-time">{message.time}</span>
                            </div>
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="message bot">
                            <span className="message-avatar">🖨️</span>
                            <div className="message-content">
                                <div className="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Replies */}
                <div className="quick-replies">
                    {quickReplies.map((reply, index) => (
                        <button 
                            key={index}
                            className="quick-reply-btn"
                            onClick={() => handleQuickReply(reply.value)}
                        >
                            {reply.text}
                        </button>
                    ))}
                </div>

                {/* Input */}
                <div className="chatbot-input">
                    <input 
                        type="text"
                        placeholder="Écrivez votre message..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button 
                        className="send-btn"
                        onClick={handleSend}
                        disabled={!inputValue.trim()}
                    >
                        📤
                    </button>
                </div>
            </div>
        </>
    );
};

export default Chatbot;