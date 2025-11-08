"use client";

import { useState, useEffect } from 'react';
import { getCommentsByPostId, type Comment } from '@/lib/data';
import CommentList from './CommentList';
import CommentForm from './CommentForm';

type CommentSectionProps = {
  postId: string;
};

export default function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    // In a real app, you'd fetch this data.
    setComments(getCommentsByPostId(postId));
  }, [postId]);

  const handleAddComment = (newCommentText: string) => {
    // This is a mock implementation.
    const newComment: Comment = {
      id: `c${comments.length + 10}`,
      postId: postId,
      author: {
        name: 'Guest',
        avatarUrl: 'https://picsum.photos/seed/guest/40/40',
      },
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      text: newCommentText,
    };
    setComments(prevComments => [newComment, ...prevComments]);
  };

  return (
    <section>
      <h2 className="font-headline text-3xl font-bold mb-8">Comments ({comments.length})</h2>
      <CommentForm onSubmit={handleAddComment} />
      <CommentList comments={comments} />
    </section>
  );
}
