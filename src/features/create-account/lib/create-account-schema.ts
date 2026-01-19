import { z } from 'zod';

import { MIN_ACCOUNT_TYPE_ID, MIN_LEVERAGE } from './constants';

export const createAccountSchema = (t: (key: string) => string) =>
    z.object({
        accountTypeId: z
            .number()
            .min(MIN_ACCOUNT_TYPE_ID, t('accounts.create.accountTypeRequired')),
        leverage: z
            .number()
            .min(MIN_LEVERAGE, t('accounts.create.leverageRequired')),
        deposit: z
            .string()
            .optional()
    });

export type CreateAccountFormData = z.infer<ReturnType<typeof createAccountSchema>>;
