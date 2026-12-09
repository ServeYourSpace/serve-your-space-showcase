import { BadgeCheck, Briefcase, CalendarDays, CheckCircle2, MapPin, Printer, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import StoreBadges from '../components/StoreBadges';
import BadgeCard, { BadgeBack, BadgeFront } from '../components/badge/BadgeCard';
import Stars from '../components/badge/Stars';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_PROFILE, fetchPublicProfile, photoUrl } from '../data/publicProfile';

function useProfile(code, demo) {
  const [state, setState] = useState({ status: 'loading' });
  useEffect(() => {
    if (demo) {
      setState({ status: 'ok', profile: { ...SAMPLE_PROFILE, code: String(code).toUpperCase() } });
      return undefined;
    }
    const ctrl = new AbortController();
    setState({ status: 'loading' });
    fetchPublicProfile(code, { signal: ctrl.signal })
      .then(setState)
      .catch(() => {});
    return () => ctrl.abort();
  }, [code, demo]);
  return state;
}

/** Page opened by a provider's QR badge: /p/:code (print sheet: ?print=1). */
export default function PublicProfilePage() {
  const { code } = useParams();
  const [params] = useSearchParams();
  const demo = params.get('demo') === '1';
  const state = useProfile(code, demo);

  if (params.get('print') === '1' && state.status === 'ok') return <PrintSheet profile={state.profile} />;
  if (state.status === 'loading') return <Shell><div className="h-64 animate-pulse rounded-4xl bg-brand-500/10" /></Shell>;
  if (state.status !== 'ok') return <Unavailable status={state.status} />;
  return <Profile profile={state.profile} />;
}

function Shell({ children }) {
  return <div className="container max-w-3xl pb-24 pt-[calc(var(--nav-h)+2rem)]">{children}</div>;
}

function Unavailable({ status }) {
  const { t } = useTranslation();
  return (
    <Shell>
      <div className="glass rounded-4xl p-10 text-center">
        <img src="/images/servibot/servibot_3.png" alt="" className="mx-auto h-36 w-auto animate-float" />
        <h1 className="mt-6 font-display text-3xl font-bold">
          {t(status === 'notFound' ? 'profile.notFound' : 'profile.offline')}
        </h1>
        <p className="mt-3 text-muted">{t(status === 'notFound' ? 'profile.notFoundText' : 'profile.offlineText')}</p>
        <Button href="/" className="mt-8">{t('detail.home')}</Button>
      </div>
    </Shell>
  );
}

function Profile({ profile }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const name = `${profile.prenom ?? ''} ${profile.nomInitiale ?? ''}`.trim();
  const avatar = photoUrl(profile.photo);

  useEffect(() => {
    document.title = `${name} · ${t('profile.metaTitle')} · ServeYourSpace`;
  }, [name, t]);

  const fmtDate = (d, opts) => {
    try {
      return new Date(d).toLocaleDateString(language === 'ar' ? 'ar-MA' : language, opts);
    } catch {
      return '';
    }
  };
  const total = Math.max(1, profile.avisCount || 0);

  return (
    <Shell>
      {profile.demo && (
        <p className="mb-4 inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-600">
          {t('profile.demo')}
        </p>
      )}

      {/* ── En-tête ── */}
      <section className="glass rounded-4xl p-6 sm:p-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-start">
          {avatar ? (
            <img src={avatar} alt="" className="h-28 w-28 shrink-0 rounded-full border-4 border-brand-500/30 object-cover" />
          ) : (
            <span className="grid h-28 w-28 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-800 text-5xl font-extrabold text-white">
              {(profile.prenom ?? '?').charAt(0)}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold sm:text-4xl">{name}</h1>
            {!!profile.metiers?.length && (
              <p className="mt-1 text-lg font-semibold text-brand-500">{profile.metiers.join(' · ')}</p>
            )}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              {profile.identiteVerifiee && (
                <Chip className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden /> {t('profile.verified')}
                </Chip>
              )}
              {profile.ville && (
                <Chip><MapPin className="h-4 w-4" aria-hidden /> {profile.ville}</Chip>
              )}
              {profile.experienceAnnees > 0 && (
                <Chip><Briefcase className="h-4 w-4" aria-hidden /> {t('profile.experience', { count: profile.experienceAnnees })}</Chip>
              )}
              {profile.membreDepuis && (
                <Chip><CalendarDays className="h-4 w-4" aria-hidden /> {t('profile.memberSince', { date: fmtDate(profile.membreDepuis, { month: 'long', year: 'numeric' }) })}</Chip>
              )}
            </div>
          </div>
        </div>
        {profile.bio && <p className="mt-6 whitespace-pre-line leading-relaxed text-ink/90">{profile.bio}</p>}
      </section>

      {/* ── Réputation ── */}
      <section className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        <Stat value={profile.avisCount > 0 ? Number(profile.note).toFixed(1) : '—'} label={t('profile.rating')}>
          {profile.avisCount > 0 && <Stars note={Number(profile.note)} className="mt-1" />}
        </Stat>
        <Stat value={profile.avisCount ?? 0} label={t('profile.reviewsLabel')} />
        <Stat value={profile.missionsTerminees ?? 0} label={t('profile.missionsDone')} />
      </section>

      {profile.avisCount > 0 && (
        <section className="glass mt-6 rounded-4xl p-6">
          {[5, 4, 3, 2, 1].map((n) => {
            const c = Number(profile.repartition?.[n] ?? 0);
            return (
              <div key={n} className="flex items-center gap-3 py-1 text-sm" dir="ltr">
                <span className="w-4 font-bold">{n}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand-500/10">
                  <span className="block h-full rounded-full bg-amber-400" style={{ width: `${(c / total) * 100}%` }} />
                </span>
                <span className="w-8 text-end text-muted">{c}</span>
              </div>
            );
          })}
        </section>
      )}

      {/* ── Avis clients ── */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">{t('profile.reviewsTitle')}</h2>
        {profile.avis?.length ? (
          <ul className="mt-4 space-y-3">
            {profile.avis.map((a) => (
              <li key={a.idAvis} className="glass rounded-3xl p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-500/15 font-bold text-brand-600">
                      {(a.auteurNom ?? '?').charAt(0)}
                    </span>
                    <div>
                      <p className="font-semibold">{a.auteurNom || t('profile.anonymous')}</p>
                      <p className="flex items-center gap-1 text-xs text-muted">
                        <BadgeCheck className="h-3.5 w-3.5 text-brand-500" aria-hidden /> {t('profile.verifiedMission')}
                      </p>
                    </div>
                  </div>
                  <div className="text-end">
                    <Stars note={a.note} size={14} />
                    <p className="mt-0.5 text-xs text-muted">{fmtDate(a.date, { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
                {a.commentaire && <p className="mt-3 leading-relaxed">{a.commentaire}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="glass mt-4 rounded-3xl p-6 text-muted">{t('profile.noReviews')}</p>
        )}
      </section>

      {/* ── Badge + appel à l'action ── */}
      <section className="mt-12 grid items-center gap-8 sm:grid-cols-2">
        <BadgeCard profile={profile} className="mx-auto w-full max-w-sm" />
        <div>
          <h2 className="font-display text-2xl font-bold">{t('profile.ctaTitle', { name: profile.prenom })}</h2>
          <p className="mt-2 text-muted">{t('profile.ctaText')}</p>
          <StoreBadges className="mt-5" />
          <p className="mt-6 flex items-start gap-2 text-xs text-muted">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden /> {t('profile.trustNote')}
          </p>
          <a href="?print=1" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-500 underline">
            <Printer className="h-4 w-4" aria-hidden /> {t('profile.badge.print')}
          </a>
        </div>
      </section>
    </Shell>
  );
}

function Chip({ className = 'bg-brand-500/10 text-ink', children }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${className}`}>{children}</span>;
}

function Stat({ value, label, children }) {
  return (
    <div className="glass flex flex-col items-center rounded-3xl p-3 text-center sm:p-5">
      <span className="font-display text-3xl font-bold sm:text-4xl">{value}</span>
      {children}
      <span className="mt-1 text-xs text-muted sm:text-sm">{label}</span>
    </div>
  );
}

/** A4 sheet: 3 badges, front and back side by side (54 x 86 mm each), to cut out and glue back to back. */
function PrintSheet({ profile }) {
  const { t } = useTranslation();
  useEffect(() => {
    const id = window.setTimeout(() => window.print(), 1200);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="print-sheet bg-white p-6 text-black">
      <style>{`
        @page { size: A4; margin: 10mm; }
        @media print {
          body * { visibility: hidden; }
          .print-sheet, .print-sheet * { visibility: visible; }
          .print-sheet { position: absolute; inset: 0; padding: 0; }
          .no-print { display: none !important; }
        }
      `}</style>
      <div className="no-print mb-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => window.print()} className="rounded-full bg-[#5B17EB] px-5 py-2.5 font-semibold text-white">
          {t('profile.badge.print')}
        </button>
        <a href="?" className="text-sm underline">{t('profile.badge.back')}</a>
        <span className="text-sm text-neutral-500">{t('profile.badge.printHint')}</span>
      </div>
      <div className="flex flex-col gap-[6mm]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-[4mm]">
            <BadgeFront profile={profile} className="!w-[54mm] shrink-0 rounded-[3mm] outline-dashed outline-1 outline-neutral-300" />
            <BadgeBack profile={profile} className="!w-[54mm] shrink-0 rounded-[3mm] outline-dashed outline-1 outline-neutral-300" />
          </div>
        ))}
      </div>
    </div>
  );
}
