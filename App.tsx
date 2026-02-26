
import React from 'react';
import { Layout } from './components/Layout';
import { DiscoverFeature } from './features/discover/index';
import { FreeGamesFeature } from './features/free-games/index';
import { MinecraftFeature } from './features/minecraft/index';
import { LojasGamerFeature } from './features/lojas-gamer/index';
import { MultiversoFeature } from './features/multiverso/index';
import { NewsFeature } from './features/news/index';
import { GameDetailFeature } from './features/game-detail/index';
import { useNavigation } from './hooks/useNavigation';

const App: React.FC = () => {
  const { currentView, selectedGame, navigateTo, goBack } = useNavigation('home');

  const renderContent = () => {
    // Orquestrador de visualizações baseado em Features
    if (currentView === 'game-detail' && selectedGame) {
      return <GameDetailFeature game={selectedGame} onBack={goBack} />;
    }

    switch (currentView) {
      case 'home':
        return <DiscoverFeature onSelectGame={(g) => navigateTo('game-detail', g)} />;
      case 'f2p':
        return <FreeGamesFeature onSelectGame={(g) => navigateTo('game-detail', g)} />;
      case 'minecraft':
        return <MinecraftFeature onSelectGame={(g) => navigateTo('game-detail', g)} />;
      case 'multiverso':
        return <MultiversoFeature />;
      case 'stores':
        return <LojasGamerFeature />;
      case 'news':
        return <NewsFeature />;
      default:
        return <DiscoverFeature onSelectGame={(g) => navigateTo('game-detail', g)} />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      setView={(v) => navigateTo(v)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
