import { z } from 'zod';

import { MIN_ACCOUNT_TYPE_ID, MIN_LEVERAGE, MIN_DEPOSIT, MAX_DEPOSIT } from './constants';

import type { AccountType } from 'entities/account';

export const createAccountSchema = (
    t: (key: string) => string,
    accountTypes: Array<AccountType> = []
) =>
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
    })
        .superRefine((data, ctx) => {
            const selectedAccountType = accountTypes.find(
                (type) => type.id === data.accountTypeId
            );
            const isDemoAccount = selectedAccountType?.demo_group ?? false;

            if (isDemoAccount) {
                if (!data.deposit || data.deposit.trim() === '') {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: t('accounts.create.depositRequired'),
                        path: ['deposit']
                    });

                    return;
                }

                const numValue = parseFloat(data.deposit.replace(/\s/g, '').replace(',', '.'));

                if (isNaN(numValue) || numValue < MIN_DEPOSIT || numValue > MAX_DEPOSIT) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: t('accounts.create.depositRequired'),
                        path: ['deposit']
                    });
                }
            }
        });

export type CreateAccountFormData = z.infer<ReturnType<typeof createAccountSchema>>;
