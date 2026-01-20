export interface Payment {
    id: number;
    account_id: number;
    merchant_id: number;
    merchant_name: string;
    description: string;
    date: string;
    status: number;
    account_value: number;
    payment_type: 'in' | 'out' | 'transfer';
    commission_value: string;
    currency_id: number;
    currency: string;
    value: number;
    account_currency: string;
    creation_date: number;
    success_date: number;
    demo_group: number;
    server_account: number;
    group: string;
    account_type: string;
    account_transfer_id: number;
    account_transfer_group: string;
    account_transfer_server_account: number;
    account_transfer_account_type: string;
    account_transfer_account_id: number;
}

export interface RawPayment {
    id: string;
    account_id: string;
    merchant_id: string;
    merchant_name: string;
    description: string;
    date: string;
    status: string;
    account_value: string;
    payment_type: string;
    commission_value: string;
    currency_id: string;
    currency: string;
    value: string;
    account_currency: string;
    creation_date: string;
    success_date: string;
    demo_group: string;
    server_account: string;
    group: string;
    account_type: string;
    account_transfer_id: string;
    account_transfer_group: string;
    account_transfer_server_account: string;
    account_transfer_account_type: string;
    account_transfer_account_id: string;
}

export interface GetAccountPaymentsResponse {
    result?: string;
    description?: string;
    error_number?: number;
    values?: Array<RawPayment> | Record<string, RawPayment>;
}

export interface FetchAccountPaymentsParams {
    accountId: number;
    archive?: number;
    lastPeriod?: number;
}
