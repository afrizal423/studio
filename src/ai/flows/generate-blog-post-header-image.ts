'use server';
/**
 * @fileOverview Generates a blog post header image based on an inspirational image.
 *
 * - generateBlogPostHeaderImage - A function that handles the image generation process.
 * - GenerateBlogPostHeaderImageInput - The input type for the generateBlogPostHeaderImage function.
 * - GenerateBlogPostHeaderImageOutput - The return type for the generateBlogPostHeaderImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogPostHeaderImageInputSchema = z.object({
  inspirationImageDataUri: z
    .string()
    .describe(
      "A photo to inspire the header image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  blogPostTitle: z.string().describe('The title of the blog post.'),
});
export type GenerateBlogPostHeaderImageInput = z.infer<typeof GenerateBlogPostHeaderImageInputSchema>;

const GenerateBlogPostHeaderImageOutputSchema = z.object({
  headerImageDataUri: z
    .string()
    .describe(
      'The generated header image as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type GenerateBlogPostHeaderImageOutput = z.infer<typeof GenerateBlogPostHeaderImageOutputSchema>;

export async function generateBlogPostHeaderImage(
  input: GenerateBlogPostHeaderImageInput
): Promise<GenerateBlogPostHeaderImageOutput> {
  return generateBlogPostHeaderImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogPostHeaderImagePrompt',
  input: {schema: GenerateBlogPostHeaderImageInputSchema},
  output: {schema: GenerateBlogPostHeaderImageOutputSchema},
  prompt: [
    {
      media: {url: '{{inspirationImageDataUri}}'},
    },
    {
      text: `Generate a header image inspired by the above image for a blog post titled "{{blogPostTitle}}". The image should be suitable for use as a header at the top of the blog post.`,
    },
  ],
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const generateBlogPostHeaderImageFlow = ai.defineFlow(
  {
    name: 'generateBlogPostHeaderImageFlow',
    inputSchema: GenerateBlogPostHeaderImageInputSchema,
    outputSchema: GenerateBlogPostHeaderImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.inspirationImageDataUri}},
        {text: `Generate a header image inspired by the above image for a blog post titled "${input.blogPostTitle}". The image should be suitable for use as a header at the top of the blog post.`},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {headerImageDataUri: media.url!};
  }
);
