import { MapPin, ShieldCheck, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LEGAL_CONTACT } from '../../data/legal';
import { photoUrl, publicProfileUrl } from '../../data/publicProfile';
import { cn } from '../../utils/cn';
import QrCode from './QrCode';

// Card ratio of an ID badge (CR80, 54 x 86 mm). Same design as the provider app.
const CARD = 'relative aspect-[54/86] w-full overflow-hidden rounded-[18px]';
const EXACT = { printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' };

export function BadgeFront({ profile, className }) {
  const { t } = useTranslation();
  const avatar = photoUrl(profile.photo);
  const name = `${profile.prenom ?? ''} ${profile.nomInitiale ?? ''}`.trim();

  return (
    <div dir="ltr" className={cn(CARD, 'bg-white text-[#1B1030] [container-type:inline-size]', className)} style={EXACT}>
      {/* violet glow rising from the bottom, as on the mock-up */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 70% at 15% 100%, #2a0a6b 0%, #5B17EB 45%, rgba(91,23,235,.55) 68%, rgba(91,23,235,0) 85%)',
        }}
      />
      <div className="relative flex h-full flex-col px-[8cqw] pb-[7cqw] pt-[6cqw]">
        <img src="/logo/sys-icon-violet-hd.png" alt="" className="mx-auto h-[9cqw] w-auto" />
        <p className="mt-[5cqw] font-display text-[7.4cqw] font-bold leading-tight">ServeYourSpace</p>
        <p className="text-[4.3cqw] italic text-[#1B1030]/75">{t('profile.badge.tagline')}</p>

        <div className="mt-[7cqw] flex justify-center">
          {avatar ? (
            <img src={avatar} alt="" className="h-[40cqw] w-[40cqw] rounded-full border-[1.4cqw] border-white object-cover shadow-lg" />
          ) : (
            <span className="grid h-[40cqw] w-[40cqw] place-items-center rounded-full border-[1.4cqw] border-white bg-gradient-to-br from-[#8a47fa] to-[#32106b] text-[18cqw] font-extrabold text-white shadow-lg">
              {(profile.prenom ?? '?').charAt(0)}
            </span>
          )}
        </div>

        <div className="mt-auto text-white">
          <p className="font-display text-[10cqw] font-bold leading-tight">{name}</p>
          {!!profile.metiers?.length && (
            <p className="mt-[1cqw] text-[5cqw] text-white/90">{profile.metiers.slice(0, 2).join(' / ')}</p>
          )}
          <div className="mt-[5cqw] space-y-[2.2cqw] text-[4.3cqw] font-semibold">
            <p className="flex items-center gap-[2cqw]">
              <Star className="h-[4.6cqw] w-[4.6cqw] fill-amber-400 text-amber-400" aria-hidden />
              {profile.avisCount > 0
                ? `${Number(profile.note).toFixed(1)} · ${t('profile.reviewsCount', { count: profile.avisCount })}`
                : t('profile.newProvider')}
            </p>
            {profile.identiteVerifiee && (
              <p className="flex items-center gap-[2cqw]">
                <ShieldCheck className="h-[4.6cqw] w-[4.6cqw]" aria-hidden /> {t('profile.verified')}
              </p>
            )}
            {profile.ville && (
              <p className="flex items-center gap-[2cqw]">
                <MapPin className="h-[4.6cqw] w-[4.6cqw]" aria-hidden /> {profile.ville}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BadgeBack({ profile, className }) {
  const { t } = useTranslation();
  const url = publicProfileUrl(profile.code);
  return (
    <div
      dir="ltr"
      className={cn(CARD, 'text-center text-white [container-type:inline-size]', className)}
      style={{ ...EXACT, background: 'radial-gradient(120% 80% at 50% 0%, #2a0a6b 0%, #4512c4 45%, #7b4cf0 100%)' }}
    >
      <div className="relative flex h-full flex-col items-center px-[8cqw] pb-[7cqw] pt-[10cqw]">
        <img src="/logo/sys-wordmark-white-hd.png" alt="ServeYourSpace" className="h-[25cqw] w-auto" />
        <p className="mt-[7cqw] text-[5cqw] font-semibold">{t('profile.badge.seeProfile')}</p>
        <div className="mt-[3cqw] rounded-[5cqw] bg-white p-[4cqw]">
          <QrCode value={url} size="100%" className="h-[52cqw] w-[52cqw]" />
        </div>
        <p className="mt-[3cqw] text-[4cqw] font-bold tracking-[0.3em] text-white/80">{profile.code}</p>
        <div className="mt-auto text-[3.8cqw] leading-relaxed text-white/85">
          <p>{url.replace(/^https?:\/\//, '').replace(/\/p\/.*$/, '')}</p>
          <p>{LEGAL_CONTACT}</p>
        </div>
      </div>
    </div>
  );
}

/** Front and back side by side. */
export default function BadgeCard({ profile, className, cardClassName }) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>
      <BadgeFront profile={profile} className={cardClassName} />
      <BadgeBack profile={profile} className={cardClassName} />
    </div>
  );
}
