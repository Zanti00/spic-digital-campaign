import { ShieldCheck } from 'lucide-react';
import { ExternalCitationLink } from '../ui/ExternalCitationLink';

const GROUP_MEMBERS = [
  'Camar, Mobaraq',
  'Cirilo, Ethan',
  'Cruz, Cristian James',
  'Esquivel, Munich',
  'Laguitan, Kyle',
  'Pamintuan, Derrick Emmanuel',
  'Paraiso, Matt Janli',
  'Rivera, Adrian',
  'Sesante, Shelley',
  'Tormo, Bernadette',
] as const;

// Editorial footer crediting BSIT 4-1 Group 1, official verification sources, and epistemic boundaries.
export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-2 font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: '1.25rem' }}
            >
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>SuriAI</span>
            </a>
            <p className="text-body-scale max-w-[48ch] text-[var(--text-muted)]">
              Verify Before You Share. Public-interest digital advocacy hub for the BSIT 4-1 Group
              1 Social and Professional Issues in Computing (SPIC) Final Project on AI Ethics,
              Accountability, and the Future of Work.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-body-scale font-semibold text-[var(--text-primary)]">
              Official verification links
            </h3>
            <ul className="flex flex-col items-start">
              <li>
                <ExternalCitationLink href="https://verification.fda.gov.ph/">
                  FDA Verification Portal
                </ExternalCitationLink>
              </li>
              <li>
                <ExternalCitationLink href="https://verafiles.org/">
                  VERA Files Fact Checks
                </ExternalCitationLink>
              </li>
              <li>
                <ExternalCitationLink href="https://varsitarian.net/">
                  The Varsitarian
                </ExternalCitationLink>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-body-scale font-semibold text-[var(--text-primary)]">
              BSIT 4-1 Group 1
            </h3>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-1 text-sm-scale text-[var(--text-muted)] sm:grid-cols-2">
              {GROUP_MEMBERS.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-hairline)] pt-6 text-sm-scale text-[var(--text-muted)]">
          <p className="max-w-[75ch]">
            Educational and advocacy notice: SuriAI does not provide medical advice, diagnose
            conditions, or recommend treatments. Consult a licensed physician before starting or
            changing any diabetes medication. All documented exposure metrics (including 42,000+
            views and 230+ likes on the "Grey Shark" Facebook page as of August 10, 2024) reflect
            reach only and do not prove belief, purchases, injury, financial loss, or legal
            determinations. Zero personal data or analytics are collected by this static site.
          </p>
        </div>
      </div>
    </footer>
  );
}
