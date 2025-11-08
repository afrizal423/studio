import { Badge } from '@/components/ui/badge';
import type { Tag } from '@/lib/data';

type TagBadgeProps = {
  tag: Tag;
};

export default function TagBadge({ tag }: TagBadgeProps) {
  return (
    <Badge variant="secondary" className="font-normal">
      {tag.name}
    </Badge>
  );
}
