// import React from "react";
// import Comment from "./Comment";

// type CommentType = {
//   id: string;
//   text: string;
//   likes: number;
//   replies?: [];
// };

// type Props = {
//   comments: CommentType[];
//   onItemClick?: (comment: CommentType) => void;
// };

// const CommentList: React.FC<Props> = ({ comments, onItemClick }) => {
//   if (!comments.length) {
//     return (
//       <div className="text-center text-sm text-gray-500 mt-6">
//         No results found
//       </div>
//     );
//   }

//   return (
//     <div className="mt-3">
//       {comments.map((c) => (
//         <Comment
//           key={c.id}
//           text={c.text}
//           likes={c.likes}
//           replies={c.replies ?? []}
//           onClick={() => onItemClick?.(c)} // 👈 pass full comment
//         />
//       ))}
//     </div>
//   );
// };

// export default CommentList;


import type {Comment } from '../../store/useAppStore';

type CommentListProps = {
    comments: Comment[];
    onItemClick: (comment: Comment) => void;
};

export default function CommentList({ comments, onItemClick }: CommentListProps) {
    return (
        <div className="space-y-2">
            {comments.map((comment) => (
                <div
                    key={comment.id}
                    onClick={() => onItemClick(comment)}
                    className="bg-white p-4 rounded-lg shadow hover:shadow-md cursor-pointer transition-shadow"
                >
                    <p className="text-sm text-gray-800">{comment.text}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                        <span>👍 {comment.likes}</span>
                        {comment.replies && comment.replies.length > 0 && (
                            <span>💬 {comment.replies.length} replies</span>
                        )}
                    </div>
                    
                    {/* Show replies if they exist */}
                    {comment.replies && comment.replies.length > 0 && (
                        <div className="mt-3 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
                            {comment.replies.map((reply) => (
                                <div key={reply.id} className="bg-gray-50 p-2 rounded text-xs">
                                    <p className="text-gray-700">{reply.text}</p>
                                    <span className="text-gray-400 mt-1 block">👍 {reply.likes}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
            
            {comments.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                    No comments found. Start scanning!
                </div>
            )}
        </div>
    );
}