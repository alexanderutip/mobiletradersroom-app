import { z } from 'zod';

export const createEmailVerificationSchema = (t: (key: string) => string) =>
    z.object({
        code: z
            .string()
            .min(1, t('auth.enterCode'))
    });
