/**
 * WorkshopsSection — verwijzing naar het workshopaanbod op bertvanuffelen.nl,
 * onderaan de publieke docentenpagina (beide tabbladen).
 *
 * De knoppen zijn bewust wit: geel blijft voor het account en de les. De tekst
 * belooft alleen wat op de pagina achter de knop staat. Pas ze samen aan met
 * de adressen in `src/data/colofon.ts`.
 */

import { Trans, useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { Card } from '../ui';
import { getWorkshopUrl } from '../../data/colofon';

const OFFERS = ['class', 'team'] as const;

export function WorkshopsSection() {
  const { t, i18n } = useTranslation();
  const language = i18n.language.startsWith('en') ? 'en' : 'nl';
  const images = {
    class: '/images/workshops/klas.jpg',
    team: `/images/workshops/team-${language}.jpg`,
  };

  return (
    <section id="workshops" className="bg-bg-surface border-y border-border-subtle scroll-mt-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-6 sm:gap-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t('teacherLanding.workshops.title')}
          </h2>
          <p className="text-text-muted text-base sm:text-lg mt-2 max-w-2xl mx-auto">
            {t('teacherLanding.workshops.intro')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {OFFERS.map((offer) => (
            <Card key={offer} padding="none" className="overflow-hidden flex flex-col">
              <img
                src={images[offer]}
                alt=""
                width={960}
                height={384}
                loading="lazy"
                className="w-full h-auto border-b border-border-subtle"
              />
              <div className="p-5 sm:p-6 flex flex-col items-start gap-2 flex-1">
                <h3 className="text-xl font-extrabold text-text-main">
                  {t(`teacherLanding.workshops.${offer}.title`)}
                </h3>
                <p className="text-sm font-bold text-accent-800">
                  {t(`teacherLanding.workshops.${offer}.meta`)}
                </p>
                <p className="text-text-muted leading-relaxed mb-3">
                  {t(`teacherLanding.workshops.${offer}.text`)}
                </p>
                <a
                  href={getWorkshopUrl(offer, language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold border border-border-subtle text-text-main hover:bg-neutral-50 transition-colors"
                >
                  {t(`teacherLanding.workshops.${offer}.cta`)}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">({t('teacherLanding.workshops.newTab')})</span>
                </a>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-center text-text-muted">
          <Trans
            i18nKey="teacherLanding.workshops.maker"
            components={{ name: <strong className="text-text-main" /> }}
          />
        </p>
      </div>
    </section>
  );
}
