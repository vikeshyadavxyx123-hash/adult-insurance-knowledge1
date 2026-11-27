/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layout } from './components/Layout';
import { AdCounterProvider } from './context/AdCounterContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutDisclaimerPage } from './pages/AboutDisclaimerPage';
import { ClaimsGuidePage } from './pages/ClaimsGuidePage';
import { GlossaryPage } from './pages/GlossaryPage';
import { HealthInsurancePage } from './pages/HealthInsurancePage';
import { HomePage } from './pages/HomePage';
import { LifeInsurancePage } from './pages/LifeInsurancePage';
import { RetirementProtectionPage } from './pages/RetirementProtectionPage';
import { TermVsWholePage } from './pages/TermVsWholePage';

function ActivePageView() {
  const { currentPath } = useRouter();

  switch (currentPath) {
    case '/life-insurance':
      return <LifeInsurancePage />;
    case '/health-insurance':
      return <HealthInsurancePage />;
    case '/term-vs-whole-life':
      return <TermVsWholePage />;
    case '/retirement-protection':
      return <RetirementProtectionPage />;
    case '/glossary':
      return <GlossaryPage />;
    case '/claims-guide':
      return <ClaimsGuidePage />;
    case '/about-disclaimer':
      return <AboutDisclaimerPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <AdCounterProvider>
        <Layout>
          <ActivePageView />
        </Layout>
      </AdCounterProvider>
    </RouterProvider>
  );
}
