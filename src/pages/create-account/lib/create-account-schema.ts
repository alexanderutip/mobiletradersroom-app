import { z } from 'zod';

import { MIN_DEPOSIT, MAX_DEPOSIT, LEVERAGE_NOT_SET } from './constants';

export const createAccountSchema = (isDemoAccount: boolean) =>
    z.object({
        group_id: z
            .number()
            .int('Group ID must be an integer')
            .positive('Group ID must be a positive number')
            .refine((value) => !isNaN(value), {
                message: 'Group ID must be a valid number'
            }),
        leverage_id: z
            .number()
            .int('Leverage ID must be an integer')
            .refine((value) => value > LEVERAGE_NOT_SET, {
                message: 'Leverage must be set'
            }),
        deposit: isDemoAccount
            ? z
                .number()
                .min(MIN_DEPOSIT, `Deposit must be at least ${MIN_DEPOSIT}`)
                .max(MAX_DEPOSIT, `Deposit must not exceed ${MAX_DEPOSIT}`)
            : z.number().optional()
    });
