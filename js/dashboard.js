const STORAGE_KEY = 'fleet_watch_dashboard_data';

export function getWatchList() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading watch list from localStorage:', e);
    return [];
  }
}

function saveWatchList(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Error saving watch list to localStorage:', e);
  }
}

export function addToWatch(vehicleId, issueNumber, comments) {
  const watchList = getWatchList();
  
  if (isWatched(vehicleId)) {
    throw new Error('Vehicle is already on the watch dashboard.');
  }

  const newEntry = {
    entryId: crypto.randomUUID(),
    vehicleId,
    issueNumber,
    comments,
    addedAt: new Date().toISOString()
  };

  watchList.push(newEntry);
  saveWatchList(watchList);
  return newEntry;
}

export function updateWatch(entryId, issueNumber, comments) {
  const watchList = getWatchList();
  const index = watchList.findIndex(entry => entry.entryId === entryId);
  
  if (index === -1) {
    throw new Error('Watch entry not found.');
  }

  watchList[index] = {
    ...watchList[index],
    issueNumber,
    comments,
    updatedAt: new Date().toISOString()
  };

  saveWatchList(watchList);
  return watchList[index];
}

export function removeFromWatch(entryId) {
  let watchList = getWatchList();
  watchList = watchList.filter(entry => entry.entryId !== entryId);
  saveWatchList(watchList);
}

export function isWatched(vehicleId) {
  const watchList = getWatchList();
  return watchList.some(entry => entry.vehicleId === vehicleId);
}
