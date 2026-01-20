import { webofficeClient } from 'shared/api/weboffice-client';
import { PAYMENT_ARCHIVE_DEFAULT } from 'shared/constants';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams } from 'shared/lib/api-request-params';
import { applyInterfaceMask } from 'shared/lib/apply-interface-mask';

import type {
    Payment,
    RawPayment,
    GetAccountPaymentsResponse,
    FetchAccountPaymentsParams
} from '../types';

const paymentMask = {
    id: Number(),
    account_id: Number(),
    merchant_id: Number(),
    merchant_name: String(),
    description: String(),
    date: String(),
    status: Number(),
    account_value: Number(),
    payment_type: String(),
    commission_value: String(),
    currency_id: Number(),
    currency: String(),
    value: Number(),
    account_currency: String(),
    creation_date: Number(),
    success_date: Number(),
    demo_group: Number(),
    server_account: Number(),
    group: String(),
    account_type: String(),
    account_transfer_id: Number(),
    account_transfer_group: String(),
    account_transfer_server_account: Number(),
    account_transfer_account_type: String(),
    account_transfer_account_id: Number()
};

const normalizePaymentType = (type: string): 'in' | 'out' | 'transfer' => {
    const normalized = type.toLowerCase();

    if (normalized === 'transfer' || normalized === 'перевод') {
        return 'transfer';
    }

    if (normalized === 'in' || normalized === 'ввод' || normalized === 'deposit') {
        return 'in';
    }

    return 'out';
};

const convertRawPayment = (raw: RawPayment, fallbackId?: string): Payment => {
    const converted = applyInterfaceMask<Payment>({ ...raw }, paymentMask);

    if (!converted.id && fallbackId) {
        converted.id = Number(fallbackId) || 0;
    }

    converted.payment_type = normalizePaymentType(converted.payment_type);

    if (converted.account_transfer_id > 0) {
        converted.payment_type = 'transfer';
    }

    return converted;
};

export const fetchAccountPayments = async (
    params: FetchAccountPaymentsParams
): Promise<Array<Payment>> => {
    const requestParams = getAuthRequestParams({
        isAuthRequired: true,
        additionalParams: {
            account_id: params.accountId,
            archive: params.archive ?? PAYMENT_ARCHIVE_DEFAULT,
            last_period: params.lastPeriod ?? 0
        }
    });

    const response = await webofficeClient.get<GetAccountPaymentsResponse>(
        buildApiPath('payments', 'GetAccountClaims'),
        {
            params: requestParams
        }
    );

    const isSuccess = response.data.error_number === 0 || response.data.result === 'success';

    if (isSuccess && response.data.values) {
        let paymentsArray: Array<Payment>;

        if (Array.isArray(response.data.values)) {
            paymentsArray = response.data.values.map((raw) => convertRawPayment(raw));
        } else {
            paymentsArray = Object.entries(response.data.values).map(([key, raw]) =>
                convertRawPayment(raw, key));
        }

        return paymentsArray;
    }

    throw new Error(response.data.description || 'Failed to fetch account payments');
};
