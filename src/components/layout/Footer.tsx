import NewsletterSignup from '@/components/blog/NewsletterSignup';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-headline text-lg font-semibold mb-4">Lucia's Lookbook</h3>
            <p className="text-sm text-muted-foreground">
              Exploring the world of fashion, one post at a time.
            </p>
          </div>
          <div className="md:col-span-2">
            <NewsletterSignup />
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Lucia's Lookbook. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
