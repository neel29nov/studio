"use client";

import React from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel } from './ui/sidebar';

type FilterState = {
  category: string;
  priceRange: [number, number];
  discount: number;
  search: string;
};

type DealFiltersProps = {
  categories: string[];
  maxPrice: number;
  filters: FilterState;
  onFilterChange: React.Dispatch<React.SetStateAction<FilterState>>;
};

export default function DealFilters({ categories, maxPrice, filters, onFilterChange }: DealFiltersProps) {
  const handleCategoryChange = (value: string) => {
    onFilterChange(prev => ({ ...prev, category: value }));
  };
  
  const handlePriceChange = (value: [number]) => {
     onFilterChange(prev => ({ ...prev, priceRange: [prev.priceRange[0], value[0]] }));
  }

  const handleDiscountChange = (value: [number]) => {
    onFilterChange(prev => ({ ...prev, discount: value[0] }));
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange(prev => ({ ...prev, search: e.target.value }));
  };

  return (
    <div className="p-2 space-y-6">
      <SidebarGroup>
         <Input placeholder="Search deals..." value={filters.search} onChange={handleSearchChange} />
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>Category</SidebarGroupLabel>
        <SidebarGroupContent>
            <Select value={filters.category} onValueChange={handleCategoryChange}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    {categories.map(cat => (
                        <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </SidebarGroupContent>
      </SidebarGroup>
      
      <SidebarGroup>
        <SidebarGroupLabel className="flex justify-between items-center">
            <span>Max Price</span>
            <span className="font-bold text-primary">${filters.priceRange[1].toFixed(0)}</span>
        </SidebarGroupLabel>
        <SidebarGroupContent>
           <Slider
            min={0}
            max={maxPrice}
            step={1}
            value={[filters.priceRange[1]]}
            onValueChange={handlePriceChange}
          />
        </SidebarGroupContent>
      </SidebarGroup>
      
      <SidebarGroup>
        <SidebarGroupLabel className="flex justify-between items-center">
            <span>Min. Discount</span>
            <span className="font-bold text-primary">{filters.discount}%</span>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <Slider
            min={0}
            max={100}
            step={5}
            value={[filters.discount]}
            onValueValueChange={handleDiscountChange}
          />
        </SidebarGroupContent>
      </SidebarGroup>
    </div>
  );
}
