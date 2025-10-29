
import Constants from 'expo-constants';

const EXTRA = Constants.expoConfig?.extra ?? Constants.manifest?.extra ?? {};
const BASE_URL = EXTRA.OMDB_API_URL || 'https://www.omdbapi.com/';
const API_KEY = EXTRA.OMDB_API_KEY;

const qs = (obj = {}) =>
  Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');

async function callOmdb(params) {
  if (!API_KEY) throw new Error('OMDb API key yok. app.json -> extra.OMDB_API_KEY ekleyin.');
  const url = `${BASE_URL}?${qs({ apikey: API_KEY, ...params })}`;
  const r = await fetch(url);
  const j = await r.json();
  if (j.Response === 'False') {

    throw new Error(j.Error || 'OMDb error');
  }
  return j;
}


export async function omdbSearch({ query, type = 'movie', page = 1, year } = {}) {
  try {
    const j = await callOmdb({ s: query, type, page, y: year });
    return Array.isArray(j.Search) ? j.Search : [];
  } catch {
    return [];
  }
}


export async function omdbGetById(imdbID) {
  try {
    const j = await callOmdb({ i: imdbID, plot: 'short' });
    return j;
  } catch {
    return null;
  }
}


export async function omdbGetByTitle(title, year, type) {
  try {
    const j = await callOmdb({ t: title, y: year, type, plot: 'short' });
    return j;
  } catch {
    return null;
  }
}
