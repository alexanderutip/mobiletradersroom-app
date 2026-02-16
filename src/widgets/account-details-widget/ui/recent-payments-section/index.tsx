import { ArrowDownward, ArrowUpward, SwapHoriz } from '@mui/icons-material';
import { CircularProgress } from '@mui/material';

import { useAccountPaymentsQuery } from 'entities/payment';

import {
    CIRCULAR_PROGRESS_SIZE,
    DECIMAL_PLACES,
    PAYMENT_ARCHIVE_DEFAULT,
    PAYMENT_LAST_PERIOD_DEFAULT,
    RECENT_PAYMENTS_COUNT
} from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';

import {
    StyledPaymentsSection,
    StyledPaymentsTitle,
    StyledPaymentItem,
    StyledPaymentIcon,
    StyledPaymentInfo,
    StyledPaymentAmount,
    StyledPaymentDate,
    StyledPaymentSystem
} from './styled';

interface RecentPaymentsSectionProps {
    accountId: number;
}

export const RecentPaymentsSection = ({ accountId }: RecentPaymentsSectionProps) => {
    const { t } = useTranslation();
    const { data: payments = [], isLoading } = useAccountPaymentsQuery({
        accountId,
        archive: PAYMENT_ARCHIVE_DEFAULT,
        lastPeriod: PAYMENT_LAST_PERIOD_DEFAULT
    });

    if (isLoading) {
        return (
            <StyledPaymentsSection>
                <CircularProgress size={CIRCULAR_PROGRESS_SIZE} />
            </StyledPaymentsSection>
        );
    }

    if (payments.length === 0) {
        return null;
    }

    const recentPayments = payments.slice(0, RECENT_PAYMENTS_COUNT);

    const getPaymentIcon = (type: string) => {
        if (type === 'in' || type === 'deposit') {
            return <ArrowDownward color="success" />;
        }

        if (type === 'transfer') {
            return <SwapHoriz color="primary" />;
        }

        return <ArrowUpward color="error" />;
    };

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);

            return date.toLocaleDateString();
        } catch {
            return dateString;
        }
    };

    const formatAmount = (amount: number) => amount.toFixed(DECIMAL_PLACES);

    return (
        <StyledPaymentsSection>
            <StyledPaymentsTitle variant="h6">
                {t('accounts.details.recentPayments')}
            </StyledPaymentsTitle>
            {recentPayments.map((payment) => (
                <StyledPaymentItem key={payment.id}>
                    <StyledPaymentIcon>
                        {getPaymentIcon(payment.payment_type)}
                    </StyledPaymentIcon>
                    <StyledPaymentInfo>
                        <StyledPaymentSystem
                            variant="body2"
                            color="text.secondary"
                        >
                            {payment.merchant_name || payment.description}
                        </StyledPaymentSystem>
                        <StyledPaymentDate
                            variant="body2"
                            color="text.secondary"
                        >
                            {formatDate(payment.date)}
                        </StyledPaymentDate>
                    </StyledPaymentInfo>
                    <StyledPaymentAmount
                        variant="body1"
                        color={payment.payment_type === 'in' ? 'success.main' : 'error.main'}
                    >
                        {payment.payment_type === 'in' ? '+' : '-'}
                        {formatAmount(payment.account_value)} {payment.account_currency}
                    </StyledPaymentAmount>
                </StyledPaymentItem>
            ))}
        </StyledPaymentsSection>
    );
};
