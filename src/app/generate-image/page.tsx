import ImageGenerator from "@/components/image-generator/ImageGenerator";

export default function GenerateImagePage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold mb-4">Header Image Generator</h1>
        <p className="text-lg text-muted-foreground">
          Create a beautiful, AI-generated header image for your next blog post.
        </p>
      </div>
      <ImageGenerator />
    </div>
  );
}
