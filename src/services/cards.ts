import { CardItem } from '../types/CardItem';
import { getToken } from '../utils/tokenStorage';

const API_BASE_URL = 'http://127.0.0.1:8000/api/v1/cards';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

function normalizeCard(item: CardItem): CardItem {
  return {
    ...item,
    id: String(item.id),
    image: item.image ?? '',
  };
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const token = await getToken();
  return token ? { Authorization: `Token ${token}` } : {};
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      ...headers,
      ...init?.headers,
    },
  });
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return response;
}

export async function getCards(): Promise<CardItem[]> {
  const response = await request('/');
  const data: CardItem[] | PaginatedResponse<CardItem> = await response.json();
  const items = Array.isArray(data) ? data : (data.results ?? []);
  return items.map(normalizeCard);
}

export async function getCard(id: number | string): Promise<CardItem> {
  const response = await request(`/${id}/`);
  return normalizeCard(await response.json());
}

export async function createCard(formData: FormData): Promise<CardItem> {
  const response = await request('/', {
    method: 'POST',
    body: formData,
  });
  return normalizeCard(await response.json());
}

export async function updateCard(
  id: number | string,
  formData: FormData,
): Promise<CardItem> {
  const response = await request(`/${id}/`, {
    method: 'PATCH',
    body: formData,
  });
  return normalizeCard(await response.json());
}

export async function deleteCard(id: number | string): Promise<void> {
  await request(`/${id}/`, {
    method: 'DELETE',
  });
}
