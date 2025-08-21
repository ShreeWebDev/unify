"use server";

import { recommendServices, type RecommendServicesOutput } from '@/ai/flows/service-advisor';
import { z } from 'zod';

const formSchema = z.object({
  userNeeds: z.string().min(20, 'Please describe your needs in more detail (at least 20 characters).'),
});

type FormState = {
  message: string;
  data?: RecommendServicesOutput;
  error?: boolean;
}

export async function getServiceRecommendations(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    userNeeds: formData.get('userNeeds'),
  });

  if (!validatedFields.success) {
    const errorMessage = validatedFields.error.issues.map((issue) => issue.message).join(", ");
    return {
      message: errorMessage,
      error: true,
    }
  }

  try {
    const result = await recommendServices(validatedFields.data);
    return {
      message: 'Recommendations generated successfully.',
      data: result,
      error: false,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An AI error occurred. Please try again later.',
      error: true,
    }
  }
}
