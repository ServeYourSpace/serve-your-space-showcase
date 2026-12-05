// Public provider profile shown when someone scans a provider's QR badge.
// Data comes from the ServeYourSpace API (GET /api/public/prestataires/{code}),
// which only returns what a client needs to trust a provider: no phone, email,
// balance, ID card or full last name.
//
// VITE_API_URL = the public address of the API gateway, e.g. https://api.serveyourspace.ma
// `?demo=1` shows a sample profile (marked "Example") so the page can be previewed
// before the API is online.

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export const publicProfileUrl = (code) => `${window.location.origin}/p/${code}`;

export const photoUrl = (photo) => {
  if (!photo) return null;
  if (/^https?:\/\//.test(photo) || photo.startsWith('/')) return photo;
  return API_URL ? `${API_URL}/assets/userProfile/${encodeURIComponent(photo)}` : null;
};

export const SAMPLE_PROFILE = {
  code: 'DEMO2027',
  prenom: 'Youssef',
  nomInitiale: 'B.',
  photo: '/images/servibot/servibot_3.png',
  ville: 'Casablanca',
  bio: 'Plombier depuis 9 ans : fuites, chauffe-eau, salles de bain. Ponctuel et soigneux, devis clair avant de commencer.',
  experienceAnnees: 9,
  metiers: ['Plomberie', 'Chauffe-eau'],
  identiteVerifiee: true,
  membreDepuis: '2026-11-01',
  enLigne: true,
  note: 4.8,
  avisCount: 23,
  missionsTerminees: 41,
  repartition: { 5: 19, 4: 3, 3: 1, 2: 0, 1: 0 },
  avis: [
    { idAvis: 1, note: 5, commentaire: 'Arrivé à l’heure, fuite réparée en 30 minutes. Je recommande.', date: '2026-12-02T10:00:00Z', auteurNom: 'Salma H.' },
    { idAvis: 2, note: 5, commentaire: 'Très professionnel et propre.', date: '2026-11-27T10:00:00Z', auteurNom: 'Karim O.' },
    { idAvis: 3, note: 4, commentaire: null, date: '2026-11-20T10:00:00Z', auteurNom: 'Imane R.' },
  ],
  demo: true,
};

const CODE_RE = /^[A-Z0-9]{4,16}$/;

/** Returns { status: 'ok', profile } | { status: 'notFound' } | { status: 'offline' } */
export async function fetchPublicProfile(code, { signal } = {}) {
  const clean = String(code || '').trim().toUpperCase();
  if (!CODE_RE.test(clean)) return { status: 'notFound' };
  if (!API_URL) return { status: 'offline' };
  try {
    const res = await fetch(`${API_URL}/api/public/prestataires/${clean}`, {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (res.status === 404) return { status: 'notFound' };
    if (!res.ok) return { status: 'offline' };
    return { status: 'ok', profile: await res.json() };
  } catch (e) {
    if (e?.name === 'AbortError') throw e;
    return { status: 'offline' };
  }
}
