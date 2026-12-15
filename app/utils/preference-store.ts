/**
 * Store kecil berbasis localStorage untuk dipakai dengan useSyncExternalStore.
 * Tetap bekerja (tanpa persistensi) bila localStorage tidak tersedia.
 */
export function createPreferenceStore<T extends string>(key: string, values: readonly T[], fallback: T) {
    const listeners = new Set<() => void>();
    let memory: T | null = null;

    const isValid = (value: string | null): value is T => values.includes(value as T);

    return {
        get(): T {
            if (memory) return memory;
            try {
                const stored = window.localStorage.getItem(key);
                return isValid(stored) ? stored : fallback;
            } catch {
                return fallback;
            }
        },
        getServer: (): T => fallback,
        set(value: T) {
            try {
                window.localStorage.setItem(key, value);
                memory = null;
            } catch {
                memory = value;
            }
            listeners.forEach((listener) => listener());
        },
        subscribe(listener: () => void) {
            // Sinkron antar tab
            const onStorage = (event: StorageEvent) => {
                if (event.key === key || event.key === null) listener();
            };
            listeners.add(listener);
            window.addEventListener('storage', onStorage);
            return () => {
                listeners.delete(listener);
                window.removeEventListener('storage', onStorage);
            };
        },
    };
}
