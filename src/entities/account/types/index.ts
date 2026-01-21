export interface Account {
    account_id: number;
    server_account: number;
    balance: number;
    bonus: number;
    show_bonuses: number;
    actives: number;
    freeBalance: number;
    margin: number;
    claimSum?: number;
    group_id: number;
    group: string;
    curr: string;
    hidden: number;
    demo_group: boolean;
    leverage?: number;
    server_name: string;
    server_type: string;
    hide_leverage: number;
    server_id: number;
    balance_out?: number;
}

export interface GetBalanceInfoResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: Array<Account>;
}
