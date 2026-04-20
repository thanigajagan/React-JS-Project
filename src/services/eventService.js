import { MOCK_EVENTS } from '../data/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Session-persistent simulated metadata
const STORAGE_KEY = 'concertzz_simulated_meta';

const getStoredMeta = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? new Map(Object.entries(JSON.parse(stored))) : new Map();
};

const saveStoredMeta = (metaMap) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(metaMap)));
};

const getEventMeta = (id) => {
  const metaMap = getStoredMeta();
  
  if (!metaMap.has(id)) {
    metaMap.set(id, {
      viewers: Math.floor(Math.random() * 45) + 5,
      seatsLeft: Math.floor(Math.random() * 100) + 12,
      sellingFast: Math.random() > 0.7,
      lastUpdate: Date.now()
    });
    saveStoredMeta(metaMap);
  }

  const meta = metaMap.get(id);
  
  // Gradual Seat Depletion Logic
  // Decrease seats by 1-2 every 30 minutes of session time (simulated)
  const now = Date.now();
  const minutesPassed = (now - meta.lastUpdate) / (1000 * 60);
  
  if (minutesPassed > 5 && meta.seatsLeft > 5) {
     const reduction = Math.floor(minutesPassed / 5); // reduce every 5 mins for slightly faster visible demand
     meta.seatsLeft = Math.max(2, meta.seatsLeft - reduction);
     meta.lastUpdate = now;
     saveStoredMeta(metaMap);
  }

  return meta;
};

export const eventService = {
  /**
   * Standardized production latency (1.2s - 1.5s)
   */
  async getEvents(category = 'All') {
    await delay(1200 + Math.random() * 300); 
    let events = MOCK_EVENTS;
    
    if (category !== 'All') {
      events = MOCK_EVENTS.filter(e => e.category === category);
    }

    return events.map(e => ({
      ...e,
      ...getEventMeta(e.id)
    }));
  },

  /**
   * Fetches a single event by ID
   */
  async getEventById(id) {
    await delay(1200 + Math.random() * 300);
    const event = MOCK_EVENTS.find(e => e.id === id);
    if (!event) return null;
    
    return {
      ...event,
      ...getEventMeta(id)
    };
  },

  /**
   * Fetches home sections with strict deduplication
   */
  async getHomeData() {
    await delay(1300 + Math.random() * 200);
    
    const all = MOCK_EVENTS.map(e => ({ ...e, ...getEventMeta(e.id) }));
    
    const trending = all.filter(e => e.trending).slice(0, 5);
    const usedIds = new Set(trending.map(e => e.id));
    
    const upcoming = all
      .filter(e => !usedIds.has(e.id))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 6);
    upcoming.forEach(e => usedIds.add(e.id));
    
    const recommended = all
      .filter(e => !usedIds.has(e.id))
      .sort(() => 0.5 - Math.random())
      .slice(0, 5);

    return { trending, upcoming, recommended, all };
  }
};
