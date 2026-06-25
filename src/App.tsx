import { useState, useCallback } from 'react';
import { Home, Image, Bookmark, Settings } from 'lucide-react';
import HomeScreen from './screens/HomeScreen';
import QuestionnaireScreen, { QAnswers } from './screens/QuestionnaireScreen';
import LoadingScreen from './screens/LoadingScreen';
import ReportScreen from './screens/ReportScreen';
import PlantProfileScreen from './screens/PlantProfileScreen';
import GalleryScreen from './screens/GalleryScreen';
import SavedScreen from './screens/SavedScreen';
import SettingsScreen from './screens/SettingsScreen';
import AboutScreen from './screens/AboutScreen';

type Screen =
  | 'home'
  | 'questionnaire'
  | 'loading'
  | 'report'
  | 'plant'
  | 'gallery'
  | 'saved'
  | 'settings'
  | 'about';

type NavTab = 'home' | 'gallery' | 'saved' | 'settings';

const NAV_TABS: { id: NavTab; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'gallery', icon: Image, label: 'Gallery' },
  { id: 'saved', icon: Bookmark, label: 'Saved' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

const NAV_SCREENS: Screen[] = ['home', 'gallery', 'saved', 'settings'];

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [prevScreen, setPrevScreen] = useState<Screen>('home');
  const [nav, setNav] = useState<NavTab>('home');
  const [answers, setAnswers] = useState<QAnswers>({
    city: '', climate: '', soil: '', space: '', sun: '', care: '', prefs: [],
  });
  const [selectedPlantId, setSelectedPlantId] = useState<number>(1);
  const [savedPlants, setSavedPlants] = useState<number[]>([]);

  const go = (to: Screen, prev?: Screen) => {
    setPrevScreen(prev ?? screen);
    setScreen(to);
    if (NAV_SCREENS.includes(to)) setNav(to as NavTab);
  };

  const handleSavePlant = useCallback((plantId: number) => {
    setSavedPlants((prev) =>
      prev.includes(plantId) ? prev.filter((id) => id !== plantId) : [...prev, plantId]
    );
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScreen onFindMatch={() => go('questionnaire', 'home')} />;

      case 'questionnaire':
        return (
          <QuestionnaireScreen
            onBack={() => go('home')}
            onSubmit={(q) => {
              setAnswers(q);
              go('loading', 'questionnaire');
            }}
          />
        );

      case 'loading':
        return <LoadingScreen onComplete={() => go('report', 'loading')} />;

      case 'report':
        return (
          <ReportScreen
            answers={answers}
            savedPlants={savedPlants}
            onPlantTap={(id) => { setSelectedPlantId(id); go('plant', 'report'); }}
            onSavePlant={handleSavePlant}
          />
        );

      case 'plant':
        return (
          <PlantProfileScreen
            plantId={selectedPlantId}
            savedPlants={savedPlants}
            onBack={() => go(prevScreen === 'saved' ? 'saved' : 'report')}
            onSavePlant={handleSavePlant}
          />
        );

      case 'gallery':
        return <GalleryScreen />;

      case 'saved':
        return (
          <SavedScreen
            savedPlants={savedPlants}
            onPlantTap={(id) => { setSelectedPlantId(id); go('plant', 'saved'); }}
            onStartMatch={() => { setNav('home'); go('questionnaire', 'saved'); }}
          />
        );

      case 'settings':
        return <SettingsScreen onAbout={() => go('about', 'settings')} />;

      case 'about':
        return <AboutScreen onBack={() => go('settings')} />;

      default:
        return null;
    }
  };

  const showNav = NAV_SCREENS.includes(screen) || screen === 'report';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'flex-start', justifyContent: 'center', padding: '24px 0' }}>
      <div style={{
        width: 390, minHeight: 780, background: '#FDF6EE', borderRadius: 40,
        overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
        position: 'relative', display: 'flex', flexDirection: 'column',
      }}>
        {/* Screen */}
        <div style={{
          flex: 1, overflowY: 'auto', paddingBottom: showNav ? 72 : 0,
          scrollbarWidth: 'none',
        }}>
          {renderScreen()}
        </div>

        {/* Bottom nav */}
        {showNav && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: 68,
            background: '#fff', borderTop: '1px solid #E8DDD0',
            display: 'flex', alignItems: 'center', justifyContent: 'space-around',
            padding: '0 8px 8px', zIndex: 100,
          }}>
            {NAV_TABS.map(({ id, icon: Icon, label }) => {
              const active = nav === id;
              return (
                <div
                  key={id}
                  onClick={() => go(id)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    gap: 3, cursor: 'pointer', padding: '6px 12px', borderRadius: 8,
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={20} strokeWidth={1.5} color={active ? '#3B6E44' : '#7A6A58'} />
                  <span style={{ fontSize: 10, color: active ? '#3B6E44' : '#7A6A58', letterSpacing: '0.03em' }}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
