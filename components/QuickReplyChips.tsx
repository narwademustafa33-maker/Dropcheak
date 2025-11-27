import React from 'react';

interface QuickReplyChipsProps {
    replies: string[];
    onReplyClick: (reply: string) => void;
}

const QuickReplyChips: React.FC<QuickReplyChipsProps> = ({ replies, onReplyClick }) => {
    return (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
            {replies.map(reply => (
                <button
                    key={reply}
                    onClick={() => onReplyClick(reply)}
                    className="px-3 py-1 text-sm font-semibold text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 transition-colors"
                >
                    {reply}
                </button>
            ))}
        </div>
    );
};

export default QuickReplyChips;