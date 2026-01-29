import type { Account } from '../types';

const ARRAY_START_INDEX = 0;

export const selectAccountsByPriority = (
    sortedAccounts: Array<Account>,
    limit = 3,
    minLiveForMixed = 2
): Array<Account> => {
    if (sortedAccounts.length <= limit) {
        return sortedAccounts;
    }

    const liveAccounts: Array<Account> = [];
    const demoAccounts: Array<Account> = [];

    for (const account of sortedAccounts) {
        if (account.demo_group) {
            demoAccounts.push(account);
        } else {
            liveAccounts.push(account);
        }
    }

    const liveCount = liveAccounts.length;
    const demoCount = demoAccounts.length;

    const isEnoughForMixed
        = liveCount >= minLiveForMixed && demoCount >= limit - minLiveForMixed;

    const selectedLiveCount = isEnoughForMixed
        ? minLiveForMixed
        : Math.min(limit, liveCount);

    const selectedDemoCount = Math.min(limit - selectedLiveCount, demoCount);

    const selectedAccounts: Array<Account> = [];

    for (let i = ARRAY_START_INDEX; i < selectedLiveCount; i++) {
        selectedAccounts.push(liveAccounts[i]);
    }

    for (let i = ARRAY_START_INDEX; i < selectedDemoCount; i++) {
        selectedAccounts.push(demoAccounts[i]);
    }

    return selectedAccounts;
};
