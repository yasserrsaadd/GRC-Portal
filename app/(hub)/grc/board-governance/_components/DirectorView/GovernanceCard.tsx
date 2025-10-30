'use client';

import { Card } from '@/components/ui/card';
import { CardItem } from '@/lib/types/board-governance.types';
import { FileText } from 'lucide-react';

interface GovernanceCardProps {
  item: CardItem;
}

export function GovernanceCard({ item }: GovernanceCardProps) {
  return (
    <Card className="h-64 flex flex-col items-center justify-between p-6 border-0 shadow-sm hover:shadow-lg transition-all bg-gradient-to-b from-white to-gray-50 cursor-pointer rounded-lg">
      <div className="mb-4 p-3 bg-primary/10 rounded-full">
        <FileText className="h-8 w-8 text-primary" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <h4 className="text-base font-semibold mb-2 px-2 line-clamp-2">{item.title}</h4>{' '}
        {item.subtitle && <p className="text-sm text-muted-foreground mt-1">{item.subtitle}</p>}
      </div>

      <div className="w-full h-1 bg-primary/20 rounded-full mt-auto" />
    </Card>
  );
}
