import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import './AdminMessages.css';

const AdminMessages: React.FC = () => {
    const { messages, markMessageAsRead, deleteMessage } = useAdmin();
    const [filter, setFilter] = useState('all');
    const [selectedMessage, setSelectedMessage] = useState<any>(null);

    const filteredMessages = filter === 'all' 
        ? messages 
        : filter === 'unread' 
            ? messages.filter(m => !m.read)
            : messages.filter(m => m.read);

    const handleOpenMessage = (message: any) => {
        setSelectedMessage(message);
        if (!message.read) {
            markMessageAsRead(message.id);
        }
    };

    return (
        <div className="admin-messages">
            <h1>✉️ Messages</h1>

            <div className="filters">
                <button 
                    className={filter === 'all' ? 'active' : ''} 
                    onClick={() => setFilter('all')}
                >
                    Tous ({messages.length})
                </button>
                <button 
                    className={filter === 'unread' ? 'active' : ''} 
                    onClick={() => setFilter('unread')}
                >
                    Non lus ({messages.filter(m => !m.read).length})
                </button>
                <button 
                    className={filter === 'read' ? 'active' : ''} 
                    onClick={() => setFilter('read')}
                >
                    Lus ({messages.filter(m => m.read).length})
                </button>
            </div>

            {filteredMessages.length === 0 ? (
                <div className="empty-state">
                    <p>✉️ Aucun message</p>
                </div>
            ) : (
                <div className="messages-list">
                    {filteredMessages.map(message => (
                        <div 
                            key={message.id} 
                            className={`message-card ${!message.read ? 'unread' : ''}`}
                            onClick={() => handleOpenMessage(message)}
                        >
                            <div className="message-header">
                                <span className="sender">{message.name}</span>
                                <span className="date">{message.date}</span>
                            </div>
                            <div className="message-subject">{message.subject}</div>
                            <div className="message-preview">{message.message.substring(0, 100)}...</div>
                            <button 
                                className="btn-delete"
                                onClick={(e) => { e.stopPropagation(); deleteMessage(message.id); }}
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {selectedMessage && (
                <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedMessage.subject}</h2>
                            <button onClick={() => setSelectedMessage(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div className="message-meta">
                                <p><strong>De:</strong> {selectedMessage.name}</p>
                                <p><strong>Email:</strong> {selectedMessage.email}</p>
                                <p><strong>Date:</strong> {selectedMessage.date}</p>
                            </div>
                            <div className="message-content">
                                {selectedMessage.message}
                            </div>
                            <a 
                                href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                                className="btn-reply"
                            >
                                📧 Répondre
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminMessages;