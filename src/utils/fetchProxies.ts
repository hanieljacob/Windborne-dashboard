export const BALLOON_BASE = 'https://a.windbornesystems.com/treasure/';

export async function fetchThroughProxies(url: string): Promise<string | null> {
  const proxies = [
    `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
    `https://corsproxy.io/?${encodeURIComponent(url)}`,
    `https://thingproxy.freeboard.io/fetch/${encodeURIComponent(url)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
  ];

  for (let i = 0; i < proxies.length; i++) {
    try {
      const r = await fetch(proxies[i], { mode: 'cors', cache: 'no-store' });
      if (!r.ok) continue;
      if (i === 0) {
        const j = await r.json();
        return j.contents as string;
      }
      return await r.text();
    } catch {}
  }
  return null;
}

export async function loadSnapshots(): Promise<{ hourOffset: number; data: number[][] }[]> {
  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
  const snaps: { hourOffset: number; data: number[][] }[] = [];
  const tasks: Promise<void>[] = [];

  for (let i = 0; i < 24; i++) {
    const name = String(i).padStart(2, '0') + '.json';
    const url = BALLOON_BASE + name;
    tasks.push((async () => {
      await delay(i * 40);
      const txt = await fetchThroughProxies(url);
      if (!txt) return;
      try {
        const data = JSON.parse(txt);
        if (Array.isArray(data)) snaps.push({ hourOffset: i, data });
      } catch {
        const m = txt.match(/\[[\s\S]*\]/);
        if (m) {
          try {
            const data = JSON.parse(m[0]);
            if (Array.isArray(data)) snaps.push({ hourOffset: i, data });
          } catch {}
        }
      }
    })());
  }

  await Promise.all(tasks);
  snaps.sort((a, b) => a.hourOffset - b.hourOffset);
  return snaps;
}
