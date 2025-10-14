export type TrajPoint = { hourOffset: number; lat: number; lon: number; alt: number };
export type Balloon = { index: number; traj: TrajPoint[] };
export type Snapshot = { hourOffset: number; data: number[][] };

export function buildBalloons(snapshots: Snapshot[]): Balloon[] {
  if (snapshots.length === 0) return [];
  const maxLen = Math.max(...snapshots.map(s => s.data.length));
  const balloons: Balloon[] = [];

  for (let idx = 0; idx < maxLen; idx++) {
    const traj: TrajPoint[] = [];
    for (const snap of snapshots) {
      const point = snap.data[idx];
      if (!point || point.length < 2) continue;
      const [lat, lon, alt = 0] = point.map(Number);
      if (!isFinite(lat) || !isFinite(lon)) continue;
      traj.push({ hourOffset: snap.hourOffset, lat, lon, alt });
    }
    if (traj.length > 0) balloons.push({ index: idx, traj });
  }
  return balloons;
}

export function altColor(a: number) {
  const v = Math.max(0, Math.min(100, a));
  const hue = 240 - (v / 100) * 240;
  return `hsl(${hue},80%,${40 + (v / 100) * 20}%)`;
}
