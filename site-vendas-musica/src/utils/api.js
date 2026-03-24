import { clearAuthSession, getApiBaseUrl, getAuthToken } from './auth';

const REQUEST_TIMEOUT_MS = 20000;

const parseJson = async (response) => {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch (_error) {
    return { error: text };
  }
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(Number(value || 0));

export const apiRequest = async (path, options = {}) => {
  const {
    method = 'GET',
    body,
    headers = {},
    token,
    timeoutMs = REQUEST_TIMEOUT_MS
  } = options;

  const authToken = token || getAuthToken();

  const requestHeaders = {
    ...headers
  };

  if (!(body instanceof FormData) && body !== undefined) {
    requestHeaders['Content-Type'] = requestHeaders['Content-Type'] || 'application/json';
  }

  if (authToken) {
    requestHeaders.Authorization = `Bearer ${authToken}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      method,
      headers: requestHeaders,
      body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
      signal: controller.signal
    });
  } catch (networkError) {
    if (networkError?.name === 'AbortError') {
      const timeoutError = new Error('A requisicao demorou demais. Tente novamente.');
      timeoutError.status = 408;
      throw timeoutError;
    }

    const requestError = new Error('Falha de conexao com o servidor. Verifique sua internet/API.');
    requestError.status = 0;
    requestError.cause = networkError;
    throw requestError;
  } finally {
    clearTimeout(timeout);
  }

  const data = await parseJson(response);

  if (!response.ok) {
    const message = data?.error || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;

    if (response.status === 401) {
      clearAuthSession();
    }

    throw error;
  }

  return data;
};
