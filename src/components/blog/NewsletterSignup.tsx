'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';

export default function NewsletterSignup() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    
    // In a real app, you would handle the API call here.
    console.log('Newsletter signup:', email);

    toast({
      title: 'Subscribed!',
      description: "Thanks for signing up for our newsletter.",
    });

    event.currentTarget.reset();
  };

  return (
    <div>
      <h4 className="font-headline text-md font-semibold mb-2">Subscribe to our newsletter</h4>
      <p className="text-sm text-muted-foreground mb-4">
        Get the latest posts and style tips delivered straight to your inbox.
      </p>
      <form className="flex w-full max-w-md items-center space-x-2" onSubmit={handleSubmit}>
        <Input type="email" name="email" placeholder="Enter your email" required />
        <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Mail className="mr-2 h-4 w-4" />
          Subscribe
        </Button>
      </form>
    </div>
  );
}
