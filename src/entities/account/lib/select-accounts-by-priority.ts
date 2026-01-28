import type { Account } from '../types';

const ARRAY_START_INDEX = 0;
const MIN_LIVE_FOR_MIXED = 2;

export const selectAccountsByPriority = (
    sortedAccounts: Array<Account>,
    limit = 3
): Array<Account> => {
    if (sortedAccounts.length <= limit) {
        return sortedAccounts;
    }

    const liveAccounts = sortedAccounts.filter((account) => !account.demo_group);
    const demoAccounts = sortedAccounts.filter((account) => account.demo_group);

    const liveCount = liveAccounts.length;
    const demoCount = demoAccounts.length;

    let selectedLiveCount: number;

    switch (true) {
        case liveCount >= MIN_LIVE_FOR_MIXED && demoCount >= limit - MIN_LIVE_FOR_MIXED:
            selectedLiveCount = MIN_LIVE_FOR_MIXED;
            break;
        default:
            selectedLiveCount = Math.min(limit, liveCount);
    }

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
