import { useEffect, useState } from 'react';

// I vetmi vend ku faqja flet me serverin.
export async function api(path, method = 'GET', body) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sessionStorage.getItem('token')}` },
    body: body && JSON.stringify(body),
  }).catch(() => null);
  const data = await response?.json().catch(() => null);
  if (!response?.ok) throw new Error(data?.error || 'Serveri nuk po përgjigjet.');
  return data;
}

// Hook: merr të dhënat sapo hapet faqja ose ndryshon adresa.
export function useApi(path) {
  const [state, setState] = useState({});
  const load = () => api(path).then((data) => setState({ data }), (e) => setState({ error: e.message }));
  useEffect(() => { load(); }, [path]);
  return { ...state, reload: load };
}