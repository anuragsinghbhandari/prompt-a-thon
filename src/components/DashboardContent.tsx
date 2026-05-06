"use client";

import React, { useMemo, useState, useEffect } from 'react';
import { useAppStore } from '../store';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Activity, Moon, Heart, MapPin, Utensils } from 'lucide-react';
import { Button } from './ui/Button';

// Memoized content component for performance
const DashboardContent = React.memo(() => {
  const { biometrics, currentRestaurant, isLoading } = useAppStore();
  const [swaps, setSwaps] = useState<any[]>([]);
  const [isSwapsLoading, setIsSwapsLoading] = useState(false);

  useEffect(() => {
    if (biometrics && currentRestaurant) {
      setIsSwapsLoading(true);
      fetch('/api/smart-swaps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ biometrics, restaurant: currentRestaurant })
      })
      .then(res => res.json())
      .then(data => {
        if (data.swaps) setSwaps(data.swaps);
      })
      .catch(err => console.error("Error fetching swaps:", err))
      .finally(() => setIsSwapsLoading(false));
    }
  }, [biometrics, currentRestaurant]);

  const renderBiometrics = useMemo(() => {
    if (!biometrics) return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Steps</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{biometrics.steps.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sleep Last Night</CardTitle>
            <Moon className="h-4 w-4 text-secondary-dark" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{biometrics.sleepHours}h</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">HRV (Stress)</CardTitle>
            <Heart className="h-4 w-4 text-status-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{biometrics.hrv} ms</div>
          </CardContent>
        </Card>
      </div>
    );
  }, [biometrics]);

  if (isLoading) {
    return <div>Loading your context...</div>;
  }

  return (
    <div className="space-y-6">
      {renderBiometrics}

      {currentRestaurant && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary-dark">
              <MapPin className="h-5 w-5" />
              Detected Location: {currentRestaurant.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-text-muted mb-4">
              We noticed you're at {currentRestaurant.name}. Here are some Smart Swaps tailored for your current metabolic state based on their menu.
            </p>
            {swaps.length > 0 ? (
              <div className="space-y-4">
                {swaps.map((swap, index) => (
                  <div key={index} className="bg-muted p-4 rounded-md space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-text flex items-center gap-2">
                          <Utensils className="h-4 w-4"/> Swap: {swap.originalItem} for {swap.recommendedSwap}
                        </h4>
                        <p className="text-sm text-text-muted mt-1">{swap.reason}</p>
                      </div>
                      <Button variant="outline" size="sm">Select</Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-muted p-4 rounded-md flex items-center justify-center">
                {isSwapsLoading ? <span className="animate-pulse text-primary font-medium">Generating intelligent swaps...</span> : <span>No swaps available right now.</span>}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
});

DashboardContent.displayName = 'DashboardContent';

export default DashboardContent;
