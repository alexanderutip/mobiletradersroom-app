import { ActionButtons } from 'features/account-actions';

import type { Account } from 'entities/account';

import { StyledActionsSection } from './styled';

interface AccountActionsSectionProps {
    account: Account;
}

export const AccountActionsSection = ({
    account
}: AccountActionsSectionProps) => (
    <StyledActionsSection>
        <ActionButtons
            account={account}
        />
    </StyledActionsSection>
);
