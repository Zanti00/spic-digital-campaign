import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AdvocacyCardStudio } from './components/sections/AdvocacyCardStudio';
import { CaseStudyBreakdown } from './components/sections/CaseStudyBreakdown';
import { GovernanceWorkExplorer } from './components/sections/GovernanceWorkExplorer';
import { HeroSection } from './components/sections/HeroSection';
import { PrebunkChallenge } from './components/sections/PrebunkChallenge';
import { VerificationToolkit } from './components/sections/VerificationToolkit';
import { useTheme } from './hooks/useTheme';

function CampaignShell() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className="flex min-h-screen flex-col transition-theme"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <a
        href="#verify"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:font-semibold"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: '#ffffff',
        }}
      >
        Skip to 3-Step Verification Toolkit
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="w-full flex-1">
        <HeroSection />
        <VerificationToolkit />
        <CaseStudyBreakdown />
        <GovernanceWorkExplorer />
        <PrebunkChallenge />
        <AdvocacyCardStudio />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CampaignShell />
    </ErrorBoundary>
  );
}
