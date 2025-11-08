"use server";

import { generateBlogPostHeaderImage } from "@/ai/flows/generate-blog-post-header-image";

type FormState = {
  imageUrl: string | null;
  error: string | null;
};

export async function handleImageGeneration(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const title = formData.get("blogPostTitle") as string;
  const imageFile = formData.get("inspirationImage") as File;

  if (!title || !imageFile) {
    return { imageUrl: null, error: "Title and image are required." };
  }
  
  if(imageFile.size === 0) {
    return { imageUrl: null, error: "Inspiration image is required." };
  }
  
  try {
    const imageBuffer = await imageFile.arrayBuffer();
    const inspirationImageDataUri = `data:${imageFile.type};base64,${Buffer.from(imageBuffer).toString('base64')}`;

    const result = await generateBlogPostHeaderImage({
        blogPostTitle: title,
        inspirationImageDataUri: inspirationImageDataUri
    });

    if (result.headerImageDataUri) {
      return { imageUrl: result.headerImageDataUri, error: null };
    } else {
      return { imageUrl: null, error: "Failed to generate image. The AI model did not return an image." };
    }
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { imageUrl: null, error: errorMessage };
  }
}
