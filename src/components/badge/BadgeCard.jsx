import { ShieldCheck, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { photoUrl, publicProfileUrl } from '../../data/publicProfile';
import { cn } from '../../utils/cn';
import QrCode from './QrCode';

/**
 * The provider's professional badge (same card as in the provider app).
 * variant "screen" for the page, "print" for the printable sheet.
 */
export default function BadgeCard({ profile, variant = 'screen', className }) {
  const { t } = useTranslation();
  const print = variant === 'print';
  const avatar = photoUrl(profile.photo);
  const url = publicProfileUrl(profile.code);
  const name = `${profile.prenom ?? ''} ${profile.nomInitiale ?? ''}`.trim();

  return (
    <div
      dir="ltr"
      className={cn(
        'badge-card relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#32106b] to-[#5B17EB] text-white',
        print ? 'p-5' : 'p-6 shadow-glow',
        className,
      )}
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      <img
        src="/logo/sys-icon-white.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -end-10 -top-10 h-48 w-auto opacity-[0.07]"
      />
      <div className="flex items-center justify-between">
        <img src="/logo/sys-wordmark-white.png" alt="ServeYourSpace" className="h-7 w-auto" />
        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/80">
          {t('profile.badge.kicker')}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        {avatar ? (
          <img src={avatar} alt="" className="h-[72px] w-[72px] shrink-0 rounded-full border-[3px] border-white object-cover" />
        ) : (
          <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full border-[3px] border-white bg-white/20 text-3xl font-extrabold">
            {(profile.prenom ?? '?').charAt(0)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-display text-2xl font-bold leading-tight">{name}</p>
          {!!profile.metiers?.length && <p className="mt-0.5 text-sm text-white/85">{profile.metiers.join(' · ')}</p>}
          <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
            {profile.avisCount > 0
              ? `${Number(profile.note).toFixed(1)} · ${t('profile.reviewsCount', { count: profile.avisCount })}`
              : t('profile.newProvider')}
          </p>
          {profile.identiteVerifiee && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[11px] font-bold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              {t('profile.verified')}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="rounded-2xl bg-white p-3">
          <QrCode value={url} size={print ? 118 : 132} />
        </div>
        <div className="min-w-0">
          <p className="font-display text-lg font-bold leading-snug">{t('profile.badge.scan')}</p>
          <p className="mt-1 break-all text-xs text-white/75">{url.replace(/^https?:\/\//, '')}</p>
          <p className="mt-2 text-xs font-bold tracking-[0.25em] text-white/70">{profile.code}</p>
        </div>
      </div>
    </div>
  );
}
