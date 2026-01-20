import { z } from 'zod';

export const createAccountSchema = (t: (key: string) => string) =>
    z.object({
        accountTypeId: z
            .number()
            .min(1, t('accounts.create.accountTypeRequired')),
        leverage: z
            .number()
            .min(1, t('accounts.create.leverageRequired')),
        deposit: z
            .string()
            .optional()
    });

export type CreateAccountFormData = z.infer<ReturnType<typeof createAccountSchema>>;
