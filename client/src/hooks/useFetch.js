/*
 * WHY THIS FILE EXISTS: Reusable API data hook so pages handle loading/error consistently.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: useFetch(fetcher, deps): data, loading, error, refetch; ignore stale responses.
 * WHAT DOES NOT GO HERE: Business rules, UI rendering, mutations with complex flows (services + page handlers).
 * CONNECTED TO: services/*, pages/features
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import { useEffect, useState } from 'react';
export default function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => { let live = true; setState(s => ({ ...s, loading: true })); fetcher().then(data => live && setState({ data, loading: false, error: null })).catch(error => live && setState({ data: null, loading: false, error })); return () => { live = false; }; }, deps); // eslint-disable-line
  return state;
}
