// Client for the Sovereign AI Index (https://ai-sovereign.com). No key needed. Data: CC BY 4.0.
export const URL_INDEX = 'https://ai-sovereign.com/data/index.json';

export async function index(fetcher = fetch) {
  const res = await fetcher(URL_INDEX, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`AI-Sovereign: HTTP ${res.status}`);
  return res.json();
}

export async function countries({ limit, data } = {}) {
  return (data ?? await index()).countries.slice(0, limit);
}

export async function country(nameOrCode, { data } = {}) {
  const want = String(nameOrCode).trim().toLowerCase();
  const rows = await countries({ data });
  return rows.find((c) => c.country.toLowerCase() === want || c.iso_code.toLowerCase() === want) ?? null;
}

export async function labs({ countryCode, limit, data } = {}) {
  let rows = (data ?? await index()).labs;
  if (countryCode) rows = rows.filter((x) => x.iso_code === countryCode.toUpperCase());
  return rows.slice(0, limit);
}
