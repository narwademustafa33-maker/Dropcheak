import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { getBotResponse } from '../services/dataService';
import ChatBubbleAI from './ChatBubbleAI';
import ChatBubbleUser from './ChatBubbleUser';

const RecommendBot: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Initial welcome message from the bot
        setMessages([
            {
                id: Date.now(),
                sender: 'bot',
                text: "Hi there! I'm DropCheck AI, your friendly shopping assistant. How can I help you find the perfect product today?",
                quickReplies: ["Best gadgets under ₹500", "What is trending?", "Fashion"],
            }
        ]);
    }, []);

    useEffect(() => {
        // Scroll to the latest message
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSendMessage = async (text?: string, image?: File) => {
        const messageText = text || userInput;
        if (!messageText.trim() && !image) return;

        const userMessage: ChatMessage = { id: Date.now(), sender: 'user', text: messageText };
        if (image) {
            userMessage.text = `Image: ${image.name}`;
            userMessage.image = URL.createObjectURL(image);
        }
        
        setMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setIsLoading(true);

        try {
            const botResponse = await getBotResponse(messageText, image);
            setMessages(prev => [...prev, botResponse]);
        } catch (error) {
            console.error("Failed to get bot response", error);
            const errorResponse: ChatMessage = {
                id: Date.now() + 1,
                sender: 'bot',
                text: "Oops! Something went wrong. Please try again."
            };
            setMessages(prev => [...prev, errorResponse]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleQuickReply = (reply: string) => {
        handleSendMessage(reply);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleSendMessage('', e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col h-full">
             <div className="p-4 text-center border-b border-gray-200">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-white text-lg mx-auto shadow-lg">
                   AI
                </div>
                <h2 className="text-xl font-bold text-gray-800 mt-2">DropCheck AI Assistant</h2>
                <p className="text-sm text-gray-500">Your personal product finding bot</p>
            </div>
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {messages.map(msg =>
                    msg.sender === 'bot' ? (
                        <ChatBubbleAI key={msg.id} message={msg} onQuickReply={handleQuickReply} />
                    ) : (
                        <ChatBubbleUser key={msg.id} message={msg} />
                    )
                )}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-200 rounded-xl rounded-bl-none p-3 max-w-sm">
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
            <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex items-center bg-gray-100 rounded-full p-2">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask for recommendations..."
                        className="flex-grow bg-transparent focus:outline-none px-3 text-gray-800"
                    />
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </button>
                    <button onClick={() => alert('Voice input coming soon!')} className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 10v4M5 8V4m0 0h4M5 4l5 5m14-5v4m0 0h-4m4 0l-5 5" /></svg>
                    </button>
                    <button
                        onClick={() => handleSendMessage()}
                        disabled={isLoading || !userInput.trim()}
                        className="p-2 bg-indigo-600 text-white rounded-full disabled:bg-indigo-300 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecommendBot;