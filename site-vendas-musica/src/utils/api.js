import { clearAuthSession, getApiBaseUrl, getAuthToken } from './auth';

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
    token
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

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body)
  });

  const data = await parseJson(response);

  if (!response.ok) {
    const message = data?.error || 'Request failed';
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
