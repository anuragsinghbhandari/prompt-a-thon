"use client";

import { useEffect, lazy, Suspense } from 'react';
import { useAppStore } from '../store';
import { fetchGoogleFitData } from '../services/googleFit';
import { getCurrentRestaurant } from '../services/places';
import { signInAnonymously } from 'firebase/auth';
import { auth } from '../services/firebase';

const DashboardContent = lazy(() => import('../components/DashboardContent'));

export default function Dashboard() {
  const { setBiometrics, setCurrentRestaurant, setIsLoading } = useAppStore();

  useEffect(() => {
    const initializeData = async () => {
      setIsLoading(true);
      try {
        try {
          // Authenticate anonymously for the sake of the demo
          await signInAnonymously(auth);
        } catch (authError) {
          console.warn("Firebase Auth bypassed (likely missing or dummy API key). Using mock data.", authError);
        }

        // Fetch mock biometrics and restaurant data concurrently
        const [biometricsData, restaurantData] = await Promise.all([
          fetchGoogleFitData(),
          getCurrentRestaurant(0, 0), // Mock coordinates
        ]);

        if (biometricsData) setBiometrics(biometricsData);
        if (restaurantData) setCurrentRestaurant(restaurantData);

      } catch (error) {
        console.error("Initialization error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();
  }, [setBiometrics, setCurrentRestaurant, setIsLoading]);

  return (
    <div className="min-h-screen bg-background text-text pb-20 md:pb-0">
      {/* TopAppBar */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md px-6 py-4 md:px-12 flex items-center justify-between border-b border-muted">
        <div>
          <h1 className="text-2xl font-serif text-primary-dark font-bold tracking-tight">Nourish</h1>
          <p className="text-sm text-text-muted mt-0.5">Mindful Nutrition</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center text-paper shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
      </header>

      <main className="p-6 md:p-12 max-w-7xl mx-auto">
        <Suspense fallback={<div className="flex justify-center p-12"><div className="animate-pulse w-8 h-8 rounded-full bg-primary/50"></div></div>}>
          <DashboardContent />
        </Suspense>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-paper border-t border-muted px-6 py-3 flex justify-between items-center md:hidden z-20">
        <button className="flex flex-col items-center text-primary font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
          <span className="text-xs">Today</span>
        </button>
        <button className="flex flex-col items-center text-text-muted hover:text-primary transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
          <span className="text-xs">Journal</span>
        </button>
        <button className="flex flex-col items-center text-text-muted hover:text-primary transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
          <span className="text-xs">Swaps</span>
        </button>
        <button className="flex flex-col items-center text-text-muted hover:text-primary transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
          <span className="text-xs">Insights</span>
        </button>
      </nav>
    </div>
  );
}
