import { useEffect } from 'react';
import { reactify, YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } from './lib/ymaps';
import type { YMapLocationRequest } from 'ymaps3';
import './App.css';

function App() {
  useEffect(() => {
    // Проверка, что API загружено (необязательно, если используем index.html)
    if (!window.ymaps3) {
      console.error('Yandex Maps API не загружено');
    }
  }, []);

  const LOCATION: YMapLocationRequest = reactify.useDefault({ center: [59.9343, 30.3351], zoom: 11 });

  return (
    <div className="App">
      <h1>Карта Санкт-Петербурга</h1>
      <div style={{ width: '100%', height: '500px' }}>
        <YMap location={LOCATION} >
          <YMapDefaultSchemeLayer />
          <YMapDefaultFeaturesLayer />
          <YMapMarker coordinates={reactify.useDefault([59.9398, 30.3146])} draggable={true}>
            <section>
              <h1>You can drag this header</h1>
            </section>
          </YMapMarker>
        </YMap>
      </div>
    </div>
  );
}

export default App;