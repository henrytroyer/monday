import type { ReactNode } from 'react';
import { AppHeader } from './AppHeader';
import { SiteFooter } from './SiteFooter';
import type { GeneralInfoSectionId, PortalTab } from '../lib/nav';

export function PortalShell({
  tab,
  generalInfoSection = null,
  onTabChange,
  onGeneralInfoSection,
  onSignOut,
  portalName,
  homeOnly = false,
  toast,
  footerTone = 'soft',
  footerFlush = false,
  stretchMain = false,
  children,
}: {
  tab: PortalTab;
  generalInfoSection?: GeneralInfoSectionId | null;
  onTabChange: (next: Exclude<PortalTab, 'generalInfo'>) => void;
  onGeneralInfoSection: (section: GeneralInfoSectionId) => void;
  onSignOut: () => void;
  portalName?: string | null;
  homeOnly?: boolean;
  toast?: string | null;
  footerTone?: 'soft' | 'white' | 'sand' | 'deep';
  /** Drop the gap under the page so a full-bleed photo meets the footer. */
  footerFlush?: boolean;
  /** Let the page fill the space under the header, so a full-bleed backdrop can cover the margins. */
  stretchMain?: boolean;
  children: ReactNode;
}) {
  const hugContent =
    tab === 'generalInfo' &&
    (generalInfoSection === 'orientation' ||
      generalInfoSection === 'practical' ||
      generalInfoSection === 'galini');

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-crm-white">
      <AppHeader
        tab={tab}
        generalInfoSection={generalInfoSection}
        onTabChange={onTabChange}
        onGeneralInfoSection={onGeneralInfoSection}
        onSignOut={onSignOut}
        portalName={portalName}
        homeOnly={homeOnly}
      />
      {toast ? (
        <p role="status" className="mx-auto mt-4 w-full max-w-5xl px-5">
          <span className="block rounded-xl border border-navy/15 bg-crm-indigo-50 px-3 py-2 text-sm text-navy">
            {toast}
          </span>
        </p>
      ) : null}
      <main
        className={
          stretchMain
            ? 'mx-auto flex w-full max-w-5xl flex-1 flex-col px-5'
            : `mx-auto w-full ${hugContent ? '' : 'flex-1 '}px-5 ${
                tab === 'volunteer'
                  ? 'max-w-6xl pt-0 pb-0'
                  : footerFlush
                    ? 'max-w-5xl pt-8 pb-0'
                    : tab === 'visionValues' || tab === 'guidelinesFaith'
                      ? 'flex max-w-5xl flex-col pt-8 pb-0'
                      : 'max-w-5xl py-8'
              }`
        }
      >
        {children}
      </main>
      <SiteFooter tone={footerTone} pin={!hugContent} />
    </div>
  );
}
