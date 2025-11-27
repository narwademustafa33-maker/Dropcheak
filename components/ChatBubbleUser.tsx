import React from 'react';
import type { ChatMessage } from '../types';

interface ChatBubbleUserProps {
    message: ChatMessage;
}

const ChatBubbleUser: React.FC<ChatBubbleUserProps> = ({ message }) => {
    return (
        <div className="flex justify-end animate-fade-in">
            <div className="bg-indigo-600 text-white rounded-xl rounded-br-none p-3 max-w-sm">
                {message.image && (
                     <img src={message.image} alt="User upload" className="w-full max-w-xs rounded-lg mb-2" />
                )}
                <p className="text-sm">{message.text}</p>
            </div>
        </div>
    );
};

export default ChatBubbleUser;