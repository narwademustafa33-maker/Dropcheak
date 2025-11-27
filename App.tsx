import React, { useState } from 'react';
import type { AppView, ProductInsight, SearchMode } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import RecommendBot from './components/RecommendBot';
import ProfilePage from './components/ProfilePage';
import ProductInsightsPage from './components/ProductInsightsPage';
import { useAuth } from './src/context/AuthContext';

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState<AppView>('home');
  const [productInsight, setProductInsight] = useState<ProductInsight | null>(null);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string | undefined>(undefined);
  const [initialSearchMode, setInitialSearchMode] = useState<SearchMode | undefined>(undefined);


  const handleNavigateToSearch = (mode: SearchMode, query?: string) => {
    setInitialSearchQuery(query);
    setInitialSearchMode(mode);
    setActiveView('search');
  };

  const handleSearchComplete = (insight: ProductInsight) => {
    setProductInsight(insight);
  };

  const handleBackFromInsights = () => {
    setProductInsight(null);
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <HomePage onNavigateToSearch={handleNavigateToSearch} />;
      case 'search':
        return <SearchPage initialQuery={initialSearchQuery} initialMode={initialSearchMode} onSearchComplete={handleSearchComplete} />;
      case 'aiBot':
        return <RecommendBot />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage onNavigateToSearch={handleNavigateToSearch} />;
    }
  };
  
  const MainApp = () => (
    <div className="flex-grow overflow-y-auto pb-16">
        {renderContent()}
    </div>
  );

  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen font-sans">
      <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col shadow-2xl">
        <Header onBack={productInsight ? handleBackFromInsights : undefined} />
        <main className="flex-grow flex flex-col">
            {productInsight ? <ProductInsightsPage insight={productInsight} /> : <MainApp />}
        </main>
        {!productInsight && <Footer activeView={activeView} setActiveView={setActiveView} />}
      </div>
    </div>
  );
};

export default App;