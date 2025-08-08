import React from 'react';
import type { Deal } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import Link from 'next/link';

const AmazonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.333 1a11.333 11.333 0 00-2.31 22.457c.288.052.58.083.875.083.473 0 .93-.053 1.37-.153l.11-.026c.422-.1.82-.236 1.18-.41.36-.174.68-.383.945-.623.264-.24.463-.51.587-.795.124-.285.17-.58.127-.87a.93.93 0 00-.106-.398c-.08-.192-.206-.353-.37-.474-.165-.12-.36-.19-.57-.2a1.05 1.05 0 00-.555.12c-.18.09-.32.23-.41.4a.9.9 0 00-.06.6c.03.28.2.52.46.69.26.17.6.26 1.02.26.22 0 .44-.02.66-.05.88-.13 1.7-.48 2.38-1.02.68-.54 1.15-1.29 1.38-2.18.23-.89.17-1.82-.13-2.65-.3-.83-.88-1.55-1.65-2.08-.77-.53-1.7-..83-2.7-.83-.34 0-.68.03-1.01.08-.33.05-.65.13-.96.23-.3.1-.6.24-.88.4-.28.16-.53.36-.75.6a2.2 2.2 0 00-.52.78c-.13.3-.18.6-.14.9.04.3.16.58.35.82.19.24.45.42.75.52s.6.1.9-.02c.3-.1.55-.28.75-.52.2-.24.32-.52.35-.82a.93.93 0 00-.1-.61c-.1-.23-.26-.43-.48-.58-.22-.15-.48-.25-.76-.28-.28-.03-.55.02-.8.13-.25.11-.48.28-.66.5-.18.22-.3.48-.36.75-.06.27-.04.55.04.82.08.27.24.52.45.72.2.2.46.35.75.43.29.08.58.1.87.05.29-.05.57-.15.82-.3.25-.15.48-.34.66-.58.18-.24.3-.5.36-.78.05-.28.02-.56-.08-.83a1.88 1.88 0 00-.54-.88 2.99 2.99 0 00-.98-.75 4.38 4.38 0 00-1.38-.47 5.07 5.07 0 00-1.7-.1c-1.12 0-2.18.26-3.12.75-..94.5-1.72 1.2-2.3 2.05-.58.85-.92 1.83-1.02 2.85-.1.97.05 1.98.44 2.9.4.92 1.04 1.72 1.86 2.33.82.6 1.8 1.02 2.82 1.18.5.08 1.02.12 1.52.12a10.43 10.43 0 003.4-.46c.56-.15.88-.3.94-.38a.25.25 0 00.06-.18v-.02c-.01-.05-.1-.1-.25-.13-.15-.03-.3-.03-.45 0-.15.03-.28.1-.4.18-.12.09-.2.2-.25.33a.5.5 0 01-.25.2c-.14.05-.3.06-.45.03a.7.7 0 01-.4-.25.92.92 0 01-.25-.45c-.06-.2-.06-.4 0-.6.05-.2.15-.38.3-.52.15-.14.33-.25.53-.32.2-.07.4-.1.6-.1H18.8c.2-.13.38-.28.52-.45.14-.17.25-.36.32-.57.07-.2.1-.4.1-.6v-.02c0-.06-.01-.12-.03-.18a.33.33 0 00-.1-.15.4.4 0 00-.15-.09.5.5 0 00-.18-.03h-.03c-.06 0-.12.01-.18.03-.06.02-.12.05-.18.08-.05.03-.1.07-.15.12s-.08.1-.1.15v.02c0 .06.01.12.03.18.02.06.05.12.08.18.03.06.07.1.12.15.05.04.1.08.15.1.06.02.12.03.18.03h.01c.21 0 .4-.06.55-.18.15-.12.25-.28.3-.47.06-.19.06-.38 0-.57a1.2 1.2 0 00-.3-.55c-.2-.2-.45-.35-.73-.42a2.4 2.4 0 00-.9-.13h-1.42c.23-.62.35-1.28.35-1.95s-.12-1.33-.35-1.95h.9c.56 0 1.1-.1 1.6-.3.5-.2.95-.5 1.35-.9.4-.4.7-.85.9-1.35.2-.5.3-.95.3-1.55s-.1-1.1-.3-1.6c-.2-.5-.5-1-.9-1.35-.4-.35-.85-.65-1.35-.85-.5-.2-1.05-.3-1.6-.3h-4.3c-.56 0-1.1.1-1.6.3-.5.2-.95.5-1.35.85-.4.35-.7.8-.9 1.35-.2.5-.3 1-.3 1.55s.1 1.1.3 1.6c.2.5.5.95.9 1.35.4.35.85.65 1.35.85.5.2 1.05.3 1.6.3h.15c.23.62.35 1.28.35 1.95zM22.667 12A10.667 10.667 0 111.333 12 10.667 10.667 0 0122.667 12z"/></svg>
)

const FlipkartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.52,9.29,18.7,4.14a.5.5,0,0,0-.4-.24H9.62a.5.5,0,0,0-.4.24L6.4,9.29a.5.5,0,0,0,0,.5L9.22,15a.5.5,0,0,0,.4.25h9.08a.5.5,0,0,0,.4-.25l2.82-5.17A.5.5,0,0,0,21.52,9.29ZM11.12,12.5H2.5a.5.5,0,0,0-.5.5v.25a.5.5,0,0,0,.5.5h8.87a.5.5,0,0,0,.4-.25L12,13.2a.5.5,0,0,0-.25-.7Zm.25-2.25L11.12,9.5H5.5a.5.5,0,0,0-.5.5v.25a.5.5,0,0,0,.5.5h5.87a.5.5,0,0,0,.4-.25Z"></path>
    </svg>
)

const SourceIcon = ({ source }: { source: Deal['source'] }) => {
  if (source === 'Amazon') return <AmazonIcon />;
  if (source === 'Flipkart') return <FlipkartIcon />;
  return null;
}


export default function DealCard({ deal, layout = 'grid' }: { deal: Deal; layout: 'grid' | 'list' }) {
  const discountBg = deal.discountPercentage > 40 ? 'bg-red-500' : deal.discountPercentage > 25 ? 'bg-yellow-500' : 'bg-green-500';

  if (layout === 'list') {
    return (
        <Card className="w-full transition-all hover:shadow-lg">
            <div className="flex items-center">
                <div className="relative h-32 w-32 flex-shrink-0">
                    <Image src={deal.imageUrl} alt={deal.title} layout="fill" objectFit="cover" className="rounded-l-lg" data-ai-hint="product image" />
                     <div className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-1 rounded-full ${discountBg}`}>
                        {deal.discountPercentage}% OFF
                    </div>
                </div>
                <div className="flex-grow p-4">
                    <CardHeader className="p-0">
                        <CardTitle className="text-base font-semibold leading-tight">{deal.title}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                            <SourceIcon source={deal.source} />
                            <span>{deal.source}</span>
                            <span className="text-foreground font-bold">|</span>
                            <span>{deal.category}</span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 mt-2">
                         <div className="flex items-baseline gap-2">
                            <p className="text-xl font-bold text-primary">${deal.price.toFixed(2)}</p>
                            <p className="text-sm text-muted-foreground line-through">${deal.originalPrice.toFixed(2)}</p>
                        </div>
                    </CardContent>
                </div>
                <div className="p-4 flex-shrink-0">
                    <Button asChild>
                        <Link href={deal.url}>View Deal</Link>
                    </Button>
                </div>
            </div>
        </Card>
    )
  }

  return (
    <Card className="overflow-hidden flex flex-col h-full transition-all hover:shadow-lg">
      <CardHeader className="p-0 relative">
        <Image src={deal.imageUrl} alt={deal.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint="product image"/>
        <div className={`absolute top-2 right-2 text-white text-xs font-bold px-2 py-1 rounded-full ${discountBg}`}>
          {deal.discountPercentage}% OFF
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
            <SourceIcon source={deal.source} />
            <span>{deal.source}</span>
            <span className="text-foreground font-bold">|</span>
            <span>{deal.category}</span>
        </div>
        <CardTitle className="text-lg font-semibold leading-tight mb-2 h-14">{deal.title}</CardTitle>
        <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-primary">${deal.price.toFixed(2)}</p>
            <p className="text-md text-muted-foreground line-through">${deal.originalPrice.toFixed(2)}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex-col items-start">
        <div className="flex flex-wrap gap-2 mb-4">
          {deal.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="capitalize">{tag}</Badge>
          ))}
        </div>
        <Button asChild className="w-full bg-accent hover:bg-accent/90">
          <Link href={deal.url}>View Deal</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
