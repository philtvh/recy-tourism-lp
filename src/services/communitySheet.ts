export interface CommunityMember {
  id: string;
  name: string;
  city: string;
  state: string;
  category: string;
  generatesCrecy: boolean;
  sellsCrecy: boolean;
  acceptsCrecy: boolean;
  descriptionPt: string;
  descriptionEn: string;
  address: string;
  contactLink: string;
  active: boolean;
}

/**
 * Default Google Sheet ID for "Recy Community Members".
 * Can also be overridden via VITE_COMMUNITY_SHEET_ID in Cloudflare Pages env vars.
 */
export const DEFAULT_COMMUNITY_SHEET_ID =
  (import.meta.env.VITE_COMMUNITY_SHEET_ID as string | undefined)?.trim() ||
  '1c2JHrfG5kTVz6jihpkUB_AC5xt5gvPcuOKf_gtm4Xko';

export function getCommunitySheetEditUrl(sheetId: string = DEFAULT_COMMUNITY_SHEET_ID): string {
  return `https://docs.google.com/spreadsheets/d/${sheetId}/edit`;
}

function parseTruthy(raw: string | undefined, defaultValue = false): boolean {
  if (!raw || !raw.trim()) return defaultValue;
  const val = raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (['yes', 'y', 'sim', 's', 'true', '1', 'x', 'ok', 'ativo', 'active'].includes(val)) {
    return true;
  }
  if (['no', 'n', 'nao', 'false', '0', 'inativo', 'inactive'].includes(val)) {
    return false;
  }
  return defaultValue;
}

/**
 * RFC-4180 CSV parser supporting quoted fields, embedded commas, escaped quotes, and CRLF/LF.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const clean = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function normalizeHeader(header: string): string {
  return header
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_');
}

function pickField(record: Record<string, string>, keys: string[]): string {
  for (const key of keys) {
    const val = record[key];
    if (val !== undefined && val.trim() !== '') return val.trim();
  }
  return '';
}

export function normalizeContactUrl(raw: string): { href: string; label: string } | null {
  const value = raw.trim();
  if (!value) return null;

  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      const host = parsed.hostname.replace(/^www\./, '');
      return { href: value, label: host };
    } catch {
      return { href: value, label: value };
    }
  }

  if (value.startsWith('@')) {
    const handle = value.slice(1).trim();
    return {
      href: `https://instagram.com/${encodeURIComponent(handle)}`,
      label: value
    };
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return { href: `mailto:${value}`, label: value };
  }

  const digits = value.replace(/\D/g, '');
  if (digits.length >= 10) {
    const phone = digits.startsWith('55') || digits.length > 11 ? digits : `55${digits}`;
    return { href: `https://wa.me/${phone}`, label: 'WhatsApp' };
  }

  return { href: `https://${value}`, label: value };
}

export function rowsToCommunityMembers(csvText: string): CommunityMember[] {
  const matrix = parseCsv(csvText);
  if (matrix.length < 2) return [];

  const headers = matrix[0].map(normalizeHeader);
  const members: CommunityMember[] = [];

  for (let i = 1; i < matrix.length; i++) {
    const cells = matrix[i];
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      record[h] = (cells[idx] || '').trim();
    });

    const name = pickField(record, ['name', 'nome', 'member', 'membro', 'business', 'comercio']);
    if (!name) continue;

    const active = parseTruthy(pickField(record, ['active', 'ativo', 'status']), true);
    if (!active) continue;

    const city = pickField(record, ['city', 'cidade', 'destino', 'destination']) || 'Brasil';
    const state = pickField(record, ['state', 'estado', 'uf', 'country', 'pais']);
    const category = pickField(record, ['category', 'categoria', 'type', 'tipo']);

    const generatesCrecy = parseTruthy(
      pickField(record, ['generates_crecy', 'gera_crecy', 'generate', 'geracao', 'gera']),
      false
    );
    const sellsCrecy = parseTruthy(
      pickField(record, [
        'sells_crecy',
        'vende_crecy',
        'buy_crecy',
        'buy_crecys',
        'comprar_crecy',
        'vende'
      ]),
      false
    );
    const acceptsCrecy = parseTruthy(
      pickField(record, [
        'accepts_crecy',
        'aceita_crecy',
        'use_crecy',
        'use_crecys',
        'usar_crecy',
        'aceita'
      ]),
      false
    );

    const descriptionPt = pickField(record, ['description_pt', 'descricao_pt', 'descricao', 'description']);
    const descriptionEn = pickField(record, ['description_en', 'descricao_en', 'description', 'descricao']);
    const address = pickField(record, [
      'address_or_neighborhood',
      'address',
      'endereco',
      'bairro',
      'neighborhood',
      'local'
    ]);
    const contactLink = pickField(record, [
      'contact_link',
      'contact',
      'contato',
      'link',
      'instagram',
      'whatsapp',
      'website'
    ]);

    members.push({
      id: `${i}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name,
      city,
      state,
      category,
      generatesCrecy,
      sellsCrecy,
      acceptsCrecy,
      descriptionPt: descriptionPt || descriptionEn,
      descriptionEn: descriptionEn || descriptionPt,
      address,
      contactLink,
      active
    });
  }

  return members;
}

export async function fetchCommunityMembers(
  sheetId: string = DEFAULT_COMMUNITY_SHEET_ID
): Promise<CommunityMember[]> {
  const cleanId = sheetId.trim();
  if (!cleanId || cleanId === '__RECY_COMMUNITY_SHEET_ID__') {
    throw new Error('Google Sheet ID not configured.');
  }

  const urls = [
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(cleanId)}/gviz/tq?tqx=out:csv`,
    `https://docs.google.com/spreadsheets/d/${encodeURIComponent(cleanId)}/export?format=csv`
  ];

  let lastError: Error | null = null;

  for (const url of urls) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        cache: 'no-store'
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const csvText = await response.text();
      if (!csvText || csvText.trim().startsWith('<!DOCTYPE') || csvText.trim().startsWith('<html')) {
        throw new Error('Sheet is not publicly readable or returned HTML.');
      }
      return rowsToCommunityMembers(csvText);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError || new Error('Failed to load Recy Community Members sheet.');
}
