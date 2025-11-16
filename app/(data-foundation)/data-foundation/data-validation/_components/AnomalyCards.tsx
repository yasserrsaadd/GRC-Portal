import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, TrendingUp, Zap } from 'lucide-react';

export default function AnomalyCards() {
  const cards = [
    {
      title: 'Total Anomalies',
      value: '247',
      icon: TrendingUp,
      iconColor: 'text-chart-6',
      valueColor: 'text-chart-6',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Resolved',
      value: '189',
      icon: CheckCircle,
      iconColor: 'text-green-600',
      valueColor: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending',
      value: '58',
      icon: Clock,
      iconColor: 'text-red-600',
      valueColor: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Avg Resolution',
      value: '2.3d',
      icon: Zap,
      iconColor: 'text-chart-7',
      valueColor: 'text-chart-7',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto py-6">
      <div className="flex flex-wrap gap-18">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="flex-1 min-w-[240px]  bg-background border border-border-muted  shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-md font-medium text-accent-foreground mb-1">
                      {card.title}
                    </p>
                    <p className={`text-2xl font-bold ${card.valueColor}`}>
                      {card.value}
                    </p>
                  </div>
                  <div>
                    <Icon className={`w-8 h-8 ${card.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}