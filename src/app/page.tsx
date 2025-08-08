import { getDeals } from '@/lib/store';
import DealDashboard from '@/components/deal-dashboard';
import { Suspense } from 'react';

export default function Home() {
  const deals = getDeals();
  return (
    <Suspense>
      <DealDashboard initialDeals={deals} />
    </Suspense>
  );
}
