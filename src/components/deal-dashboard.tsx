"use client";

import type { Deal } from '@/lib/types';
import React, { useState, useMemo } from 'react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Grid, List, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import DealFilters from './deal-filters';
import DealCard from './deal-card';
import Logo from './logo';

type FilterState = {
  category: string;
  priceRange: [number, number];
  discount: number;
  search: string;
};

export default function DealDashboard({ initialDeals }: { initialDeals: Deal[] }) {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const categories = useMemo(() => ['all', ...Array.from(new Set(initialDeals.map(d => d.category)))], [initialDeals]);
  const maxPrice = useMemo(() => Math.max(...initialDeals.map(d => d.price)), [initialDeals]);
  
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    priceRange: [0, maxPrice],
    discount: 0,
    search: '',
  });

  const filteredDeals = useMemo(() => {
    return deals.filter(deal => {
      const categoryMatch = filters.category === 'all' || deal.category === filters.category;
      const priceMatch = deal.price >= filters.priceRange[0] && deal.price <= filters.priceRange[1];
      const discountMatch = deal.discountPercentage >= filters.discount;
      const searchMatch = filters.search === '' || deal.title.toLowerCase().includes(filters.search.toLowerCase());
      return categoryMatch && priceMatch && discountMatch && searchMatch;
    });
  }, [deals, filters]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="text-xl font-semibold">Deal Tracker</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <DealFilters
            categories={categories}
            maxPrice={maxPrice}
            filters={filters}
            onFilterChange={setFilters}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b bg-card">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-lg font-semibold">Today's Top Deals</h2>
          </div>
          <div className="flex items-center gap-2">
             <div className="hidden md:flex items-center gap-1 border rounded-md p-1">
                <Button variant={layout === 'grid' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => setLayout('grid')}>
                    <Grid className="h-4 w-4" />
                </Button>
                 <Button variant={layout === 'list' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => setLayout('list')}>
                    <List className="h-4 w-4" />
                </Button>
            </div>
            <Button asChild>
              <Link href="/new-deal">
                <PlusCircle />
                <span className="hidden md:inline">New Deal</span>
              </Link>
            </Button>
          </div>
        </header>
        <main className="p-4 md:p-6">
          {filteredDeals.length > 0 ? (
            <div className={`transition-all duration-300 ${layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'flex flex-col gap-4'}`}>
              {filteredDeals.map(deal => (
                <DealCard key={deal.id} deal={deal} layout={layout} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-96 rounded-lg border-2 border-dashed">
                <h3 className="text-2xl font-semibold tracking-tight">No Deals Found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or add a new deal.</p>
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
