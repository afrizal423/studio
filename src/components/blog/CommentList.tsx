import type { Comment } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type CommentListProps = {
  comments: Comment[];
};

export default function CommentList({ comments }: CommentListProps) {
  return (
    <div className="space-y-8 mt-8">
      {comments.map(comment => (
        <div key={comment.id} className="flex gap-4">
          <Avatar>
            <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
            <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-semibold">{comment.author.name}</p>
              <span className="text-xs text-muted-foreground">&bull;</span>
              <time className="text-xs text-muted-foreground">{comment.date}</time>
            </div>
            <p className="text-sm text-foreground/90">{comment.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
