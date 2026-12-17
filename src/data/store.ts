import { useSyncExternalStore } from 'react';

// Keeps information that several screens share, while the app is open.
export function createStore<Data extends object>(start: Data) {
  let data = start;
  const listeners = new Set<() => void>();

  function get() {
    return data;
  }

  // Use this in screens. The screen updates when the data changes.
  function use() {
    return useSyncExternalStore(listen, get);
  }

  function update(changes: Partial<Data>) {
    data = { ...data, ...changes };
    listeners.forEach((listener) => listener());
  }

  function reset() {
    update(start);
  }

  function listen(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return { get, use, update, reset };
}
