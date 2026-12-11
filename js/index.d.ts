export interface Country {
  rank: number; country: string; iso_code: string; top100_entries: number; public_models: number;
  model_downloads_30d: number; rank_change: number | 'new' | null; top_labs: string[]; url: string;
}
export interface Lab {
  rank: number; lab: string; huggingface: string | null; country: string; iso_code: string;
  public_models: number; model_downloads_30d: number; url: string;
}
export interface Index { updated: string; license: string; attribution: string; countries: Country[]; labs: Lab[] }
export const URL_INDEX: string;
export function index(fetcher?: typeof fetch): Promise<Index>;
export function countries(opts?: { limit?: number; data?: Index }): Promise<Country[]>;
export function country(nameOrCode: string, opts?: { data?: Index }): Promise<Country | null>;
export function labs(opts?: { countryCode?: string; limit?: number; data?: Index }): Promise<Lab[]>;
