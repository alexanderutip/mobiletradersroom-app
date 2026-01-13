export interface GeoIpResponse {
    country: string | null;
    countryCode: string | null;
}

export interface GeoIpServiceAdapter {
    parseResponse(data: unknown): string | null;
}
