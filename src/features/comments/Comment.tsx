import React from "react";

type Reply = {
  id: string;
  text: string;
  likes: number;
};

type CommentProps = {
  text: string;
  likes: number;
  replies?: Reply[];
  onClick?: () => void;
};

const Comment: React.FC<CommentProps> = ({
  text,
  likes,
  replies = [],
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-200 mb-3 
                 cursor-pointer hover:bg-gray-50 active:scale-[0.98] transition"
    >
      {/* Comment text */}
      <p className="text-sm text-gray-800 leading-snug line-clamp-3">
        {text}
      </p>

      {/* Footer */}
      <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
        <span>👍 {likes}</span>
        <span>💬 {replies.length}</span>
      </div>

      {/* 🔥 Replies */}
      {replies.length > 0 && (
        <div className="mt-3 space-y-2 border-t pt-2">
          {replies.map((r) => (
            <div
              key={r.id}
              className="text-xs text-gray-700 bg-gray-100 p-2 rounded"
            >
              {r.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;