import type { Account } from '../types';

export const sortAccounts = (accounts: Array<Account>): Array<Account> => [...accounts].sort((a, b) => {
    if (a.demo_group !== b.demo_group) {
        return Number(a.demo_group) - Number(b.demo_group);
    }

    if (a.balance !== b.balance) {
        return b.balance - a.balance;
    }

    return a.server_account - b.server_account;
});
