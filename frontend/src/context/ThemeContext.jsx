import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useLayoutEffect,
    useMemo,
    useState,
} from 'react';

const ThemeContext = createContext(null);

const THEME_STORAGE_KEY = 'todo-theme-mode';
const PALETTE_STORAGE_KEY = 'todo-accent-palette';

const VALID_THEMES = ['system', 'light', 'dark'];
const VALID_PALETTES = ['violet', 'blue', 'emerald', 'rose', 'amber'];

function getStoredPreference(key, validValues, fallback) {
    try {
        const savedValue = localStorage.getItem(key);

        if (validValues.includes(savedValue)) {
            return savedValue;
        }
    } catch (error) {
        console.error(`Unable to read ${key}:`, error);
    }

    return fallback;
}

function getSystemTheme() {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}

function ThemeProvider({ children }) {
    const [themeMode, setThemeModeState] = useState(() =>
        getStoredPreference(THEME_STORAGE_KEY, VALID_THEMES, 'system')
    );

    const [palette, setPaletteState] = useState(() =>
        getStoredPreference(PALETTE_STORAGE_KEY, VALID_PALETTES, 'violet')
    );

    const [systemTheme, setSystemTheme] = useState(getSystemTheme);

    const resolvedTheme =
        themeMode === 'system' ? systemTheme : themeMode;

    // Listen for operating system theme changes.
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        function handleSystemThemeChange(event) {
            setSystemTheme(event.matches ? 'dark' : 'light');
        }

        setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

        mediaQuery.addEventListener('change', handleSystemThemeChange);

        return () => {
            mediaQuery.removeEventListener('change', handleSystemThemeChange);
        };
    }, []);

    // Apply theme and palette globally.
    useLayoutEffect(() => {
        document.documentElement.dataset.theme = resolvedTheme;
        document.documentElement.dataset.palette = palette;
        document.documentElement.style.colorScheme = resolvedTheme;
    }, [resolvedTheme, palette]);

    const setThemeMode = useCallback((mode) => {
        if (!VALID_THEMES.includes(mode)) {
            return;
        }

        setThemeModeState(mode);

        try {
            localStorage.setItem(THEME_STORAGE_KEY, mode);
        } catch (error) {
            console.error('Unable to save theme preference:', error);
        }
    }, []);

    const setPalette = useCallback((newPalette) => {
        if (!VALID_PALETTES.includes(newPalette)) {
            return;
        }

        setPaletteState(newPalette);

        try {
            localStorage.setItem(PALETTE_STORAGE_KEY, newPalette);
        } catch (error) {
            console.error('Unable to save accent palette:', error);
        }
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeMode(resolvedTheme === 'dark' ? 'light' : 'dark');
    }, [resolvedTheme, setThemeMode]);

    const value = useMemo(() => ({
        themeMode,
        resolvedTheme,
        setThemeMode,
        toggleTheme,
        palette,
        setPalette,
    }), [
        themeMode,
        resolvedTheme,
        setThemeMode,
        toggleTheme,
        palette,
        setPalette,
    ]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
}

export { ThemeProvider, useTheme };