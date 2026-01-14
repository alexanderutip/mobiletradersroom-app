export interface GeoIpResponse {
    country: string | null;
    countryCode: string | null;
}

export interface GeoIpApiResponse {
    city?: string;
    country?: string;
    ip?: string;
    result?: string;
    countryCode?: string;
    country_code?: string;
}

export interface GeoIpServiceAdapter {
    parseResponse(data: GeoIpApiResponse): string | null;
}
