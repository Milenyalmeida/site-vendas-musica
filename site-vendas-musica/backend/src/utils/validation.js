const UUID_V4_OR_V1_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const isValidUuid = (value) => UUID_V4_OR_V1_REGEX.test(String(value || '').trim());

export const normalizeText = (value, { minLength = 1, maxLength = 255 } = {}) => {
  const normalized = String(value || '').trim();

  if (!normalized) return null;
  if (normalized.length < minLength || normalized.length > maxLength) return null;

  return normalized;
};

export const normalizePrice = (value, { min = 0.01, max = 1000000 } = {}) => {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) return null;
  if (parsed < min || parsed > max) return null;

  return Number(parsed.toFixed(2));
};

export const normalizePositiveInteger = (value, { min = 1, max = 999 } = {}) => {
  const parsed = Number(value);

  if (!Number.isInteger(parsed)) return null;
  if (parsed < min || parsed > max) return null;

  return parsed;
};

export const normalizeImageUrl = (value) => {
  const normalized = String(value || '').trim();
  if (!normalized || normalized.length > 2048) return null;

  try {
    const parsed = new URL(normalized);
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    return parsed.toString();
  } catch (_error) {
    return null;
  }
};

export const normalizeDigits = (value) => String(value || '').replace(/\D+/g, '');

export const isLikelyValidCpf = (digitsOnlyCpf) => {
  const cpf = normalizeDigits(digitsOnlyCpf);

  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  return true;
};