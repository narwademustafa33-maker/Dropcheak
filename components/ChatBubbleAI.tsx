import React from 'react';
import type { ChatMessage } from '../types';
import ProductSuggestionCard from './ProductSuggestionCard';
import QuickReplyChips from './QuickReplyChips';

interface ChatBubbleAIProps {
    message: ChatMessage;
    onQuickReply: (reply: string) => void;
}

const ChatBubbleAI: React.FC<ChatBubbleAIProps> = ({ message, onQuickReply }) => {
    return (
        <div className="flex justify-start items-end space-x-2 animate-fade-in">
             <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0 shadow">
                AI
            </div>
            <div className="bg-gray-100 rounded-xl rounded-bl-none p-3 max-w-sm space-y-3">
                {message.text && <p className="text-gray-800 text-sm">{message.text}</p>}
                
                {message.suggestions && message.suggestions.length > 0 && (
                     <div className="flex space-x-3 overflow-x-auto py-2 -mx-3 px-3 scrollbar-hide">
                        {message.suggestions.map(product => (
                            <ProductSuggestionCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {message.quickReplies && message.quickReplies.length > 0 && (
                    <QuickReplyChips replies={message.quickReplies} onReplyClick={onQuickReply} />
                )}
            </div>
        </div>
    );
};

export default ChatBubbleAI;