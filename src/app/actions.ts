"use server";

import { z } from "zod";
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { categorizeDeal } from "@/ai/flows/categorize-deal";
import { addDeal } from "@/lib/store";
import type { Deal } from "@/lib/types";

const dealSchema = z.object({
  title: z.string(),
  description: z.string(),
  price: z.number(),
  originalPrice: z.number(),
  source: z.enum(["Amazon", "Flipkart"]),
  url: z.string().url(),
});

export async function addDealAction(values: z.infer<typeof dealSchema>) {
  const validatedFields = dealSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields." };
  }
  
  const { title, description, price, originalPrice, source, url } = validatedFields.data;

  if (price >= originalPrice) {
    return { error: "Deal price must be less than the original price." };
  }
  
  const discountPercentage = Math.round(((originalPrice - price) / originalPrice) * 100);

  try {
    const aiResult = await categorizeDeal({
      title,
      description,
      price,
      discountPercentage,
    });
    
    const newDeal: Deal = {
        id: crypto.randomUUID(),
        title,
        description,
        price,
        originalPrice,
        discountPercentage,
        source,
        url,
        imageUrl: `https://placehold.co/600x400.png?text=${encodeURIComponent(title)}`,
        category: aiResult.category,
        tags: aiResult.tags,
    };
    
    addDeal(newDeal);

  } catch (error) {
    console.error("AI categorization failed:", error);
    return { error: "Failed to categorize the deal using AI. Please try again." };
  }

  revalidatePath('/');
  redirect('/');
}
