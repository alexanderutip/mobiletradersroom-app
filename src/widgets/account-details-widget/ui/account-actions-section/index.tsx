import { ActionButtons } from 'features/account-actions';

import type { Account } from 'entities/account';

import { StyledActionsSection } from './styled';

interface AccountActionsSectionProps {
    account: Account;
    tradeButtonVariant?: number;
}

export const AccountActionsSection = ({
    account,
    tradeButtonVariant = 0
}: AccountActionsSectionProps) => (
    <StyledActionsSection>
        <ActionButtons
            account={account}
            tradeButtonVariant={tradeButtonVariant}
        />
    </StyledActionsSection>
);
