"use client";

import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { handleImageGeneration } from "@/app/actions";
import { ImageUp, Wand2, LoaderCircle, PartyPopper } from "lucide-react";
import { SubmitButton } from "./SubmitButton";

const initialState = {
  imageUrl: null,
  error: null,
};

export default function ImageGenerator() {
  const [state, formAction] = useFormState(handleImageGeneration, initialState);
  const { toast } = useToast();
  const [inspirationPreview, setInspirationPreview] = useState<string | null>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.error,
      });
    }
  }, [state.error, toast]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setInspirationPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setInspirationPreview(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create Your Image</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Blog Post Title</Label>
            <Input
              id="title"
              name="blogPostTitle"
              placeholder="e.g., 'My Summer Fashion Essentials'"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inspirationImage">Inspirational Image</Label>
            <div className="flex items-center gap-4">
                <div className="w-full">
                    <Input id="inspirationImage" name="inspirationImage" type="file" accept="image/*" required onChange={handleFileChange} />
                    <p className="text-sm text-muted-foreground mt-1">Upload a photo to inspire the AI.</p>
                </div>
                {inspirationPreview && (
                    <div className="w-20 h-20 relative rounded-md overflow-hidden border">
                        <Image src={inspirationPreview} alt="Inspiration preview" fill className="object-cover" />
                    </div>
                )}
            </div>
          </div>
          <SubmitButton />
        </form>

        {state.imageUrl && (
            <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                    <PartyPopper className="h-6 w-6 text-accent" />
                    <h3 className="font-headline text-xl">Generated Header Image!</h3>
                </div>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                    <Image src={state.imageUrl} alt="Generated header image" fill className="object-cover" />
                </div>
                 <Button variant="outline" asChild className="mt-4">
                    <a href={state.imageUrl} download="header-image.png">Download Image</a>
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
