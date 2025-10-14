import { JSX, useEffect, useState } from 'react';
import Header from './components/Header';
import InfoPanel from './components/InfoPanel';
import MapView from './components/MapView';
import { loadSnapshots } from './utils/fetchProxies';
import { buildBalloons, Balloon } from './utils/balloons';

export default function App(): JSX.Element {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    (async () => {
      const snapshots = await loadSnapshots();
      setBalloons(buildBalloons(snapshots));
    })();
  }, []);

  return (
    <div className="container">
      <Header />
      <div className="grid" style={{ gap: 16, alignItems: 'stretch' }}>
        <InfoPanel />
        <MapView balloons={balloons}/>
      </div>
    </div>
  );
}
