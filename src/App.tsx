import { lazy, Suspense } from 'react';
import { EditorialTemplate } from '@/templates/EditorialTemplate';

const ContactPage = lazy(() => import('@/pages/ContactPage'));
const LegalPage = lazy(() => import('@/pages/LegalPage'));

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/privacy-policy' || path === '/terms-and-conditions') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[var(--background)]" />}>
        <LegalPage kind={path === '/privacy-policy' ? 'privacy' : 'terms'} />
      </Suspense>
    );
  }

  if (path === '/contact') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[var(--background)]" />}>
        <ContactPage />
      </Suspense>
    );
  }

  return <EditorialTemplate />;
}
