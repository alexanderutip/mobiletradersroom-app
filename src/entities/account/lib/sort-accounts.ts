import type { Account } from '../types';

/**
 * Сортировка счетов по правилам:
 * 1. Сначала по типу live/demo - от live к demo
 * 2. Внутри групп live/demo по кол-ву средств на счете - от большего к меньшему
 * 3. Внутри групп с одинаковым кол-вом средств по номеру счета - от меньшего к большему
 */
export const sortAccounts = (accounts: Array<Account>): Array<Account> => [...accounts].sort((a, b) => {
    if (a.demo_group !== b.demo_group) {
        return a.demo_group - b.demo_group;
    }

    if (a.balance !== b.balance) {
        return b.balance - a.balance;
    }

    return a.server_account - b.server_account;
});
