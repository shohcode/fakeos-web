'use client'
import { createContext, useContext, useState, useEffect, useLayoutEffect } from 'react'

export type AccentCollor = "blue" | "purple" | "green" | "orange" | "pink" | "yellow" | "gray" | "cyan" | "teal" | "indigo" | "rose" | "lime" | "sky" | "violet" | "amber"
export type ThemeMode = 'dark' | 'light' | 'auto'
const accentColors = {
    blue: {
        color: "#3b82f6",
        hover: "#2563eb",
        soft: 'rgba(59, 130, 246, 0.14)',
    },
    purple: {
        color: "#a855f7",
        hover: "#9333ea",
        soft: 'rgba(168, 85, 247, 0.14)',
    },
    green: {
        color: '#22c55e',
        hover: '#16a34a',
        soft: 'rgba(34, 197, 94, 0.14)',
    },
    orange: {
        color: '#f97316',
        hover: '#ea580c',
        soft: 'rgba(249, 115, 22, 0.14)',
    },
    pink: {
        color: '#ec4899',
        hover: '#db2777',
        soft: 'rgba(236, 72, 153, 0.14)',
    },
    yellow: {
        color: "#eab308",
        hover: "#ca8a04",
        soft: "rgba(234, 179, 8, 0.14)",
    },
    gray: {
        color: "#9ca3af",
        hover: "#6b7280",
        soft: "rgba(156, 163, 175, 0.14)",
    },
    cyan: {
        color: "#06b6d4",
        hover: "#0891b2",
        soft: "rgba(6, 182, 212, 0.14)",
    },
    teal: {
        color: "#14b8a6",
        hover: "#0d9488",
        soft: "rgba(20, 184, 166, 0.14)",
    },
    indigo: {
        color: "#6366f1",
        hover: "#4f46e5",
        soft: "rgba(99, 102, 241, 0.14)",
    },
    rose: {
        color: "#f43f5e",
        hover: "#e11d48",
        soft: "rgba(244, 63, 94, 0.14)",
    },
    lime: {
        color: "#84cc16",
        hover: "#65a30d",
        soft: "rgba(132, 204, 22, 0.14)",
    },
    sky: {
        color: "#0ea5e9",
        hover: "#0284c7",
        soft: "rgba(14, 165, 233, 0.14)",
    },
    violet: {
        color: "#8b5cf6",
        hover: "#7c3aed",
        soft: "rgba(139, 92, 246, 0.14)",
    },
    amber: {
        color: "#f59e0b",
        hover: "#d97706",
        soft: "rgba(245, 158, 11, 0.14)",
    },
}

const themeModes = {
    dark: {
        background: "#0D1117",
        foreground: "#FFFFFF",
        card: "#181e2b",
        border: "#2a3445",
        input: "#0D1117",
        control: "#111722",
        controlHover: "#202b3b"
    },
    light: {
        background: "#FFFFFF",
        foreground: "#0D1117",
        card: "#F1F5F9",
        border: "#e2e8f0",
        input: "#E2E8F0",
        control: "#E8EDF4",
        controlHover: "#DCE4EE"
    }
}

type ThemeContextType = {
    accentColor: AccentCollor
    setAccentColor: (color: AccentCollor) => void
    themeMode: ThemeMode
    setThemeMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [accentColor, setAccentColor] = useState<AccentCollor>('blue')
    const [themeMode, setThemeMode] = useState<ThemeMode>('dark')
    const [isLoaded, setIsLoaded] = useState(false)
    useLayoutEffect(() => {
        const saveColor = localStorage.getItem('accentColor')
        const saveMode = localStorage.getItem('themeMode')

        if (saveColor && saveColor in accentColors) {
            setAccentColor(saveColor as AccentCollor)
        }

        if (saveMode && ['dark', 'light', 'auto'].includes(saveMode)) {
            setThemeMode(saveMode as ThemeMode)
        }
        setIsLoaded(true)
    }, [])

    useLayoutEffect(() => {
        if (!isLoaded) return
        document.documentElement.style.setProperty("--accent-color", accentColors[accentColor].color)
        document.documentElement.style.setProperty('--accent-hover', accentColors[accentColor].hover)
        document.documentElement.style.setProperty('--accent-soft', accentColors[accentColor].soft)
    }, [accentColor, isLoaded])

    useEffect(() => {
        if (!isLoaded) return

        localStorage.setItem('accentColor', accentColor)
    }, [accentColor, isLoaded])

    useLayoutEffect(() => {
        if (!isLoaded) return
        if (themeMode == 'dark') {
            document.documentElement.style.setProperty('--background', themeModes[themeMode].background)
            document.documentElement.style.setProperty('--foreground', themeModes[themeMode].foreground)
            document.documentElement.style.setProperty('--border', themeModes[themeMode].border)
            document.documentElement.style.setProperty('--card', themeModes[themeMode].card)
            document.documentElement.style.setProperty('--input', themeModes[themeMode].input)
            document.documentElement.style.setProperty('--control', themeModes[themeMode].control)
            document.documentElement.style.setProperty('--control-hover', themeModes[themeMode].controlHover)
        } else if (themeMode == 'light') {
            document.documentElement.style.setProperty('--background', themeModes[themeMode].background)
            document.documentElement.style.setProperty('--foreground', themeModes[themeMode].foreground)
            document.documentElement.style.setProperty('--border', themeModes[themeMode].border)
            document.documentElement.style.setProperty('--card', themeModes[themeMode].card)
            document.documentElement.style.setProperty('--input', themeModes[themeMode].input)
            document.documentElement.style.setProperty('--control', themeModes[themeMode].control)
            document.documentElement.style.setProperty('--control-hover', themeModes[themeMode].controlHover)
        } else if (themeMode == 'auto') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
            const handleChange = (e: MediaQueryListEvent) => {
                if (e.matches == true) {
                    document.documentElement.style.setProperty('--background', themeModes.dark.background)
                    document.documentElement.style.setProperty('--foreground', themeModes.dark.foreground)
                    document.documentElement.style.setProperty('--card', themeModes.dark.card)
                    document.documentElement.style.setProperty('--border', themeModes.dark.border)
                    document.documentElement.style.setProperty('--input', themeModes.dark.input)
                    document.documentElement.style.setProperty('--control', themeModes.dark.control)
                    document.documentElement.style.setProperty('--control-hover', themeModes.dark.controlHover)
                } else if (e.matches == false) {
                    document.documentElement.style.setProperty('--background', themeModes.light.background)
                    document.documentElement.style.setProperty('--foreground', themeModes.light.foreground)
                    document.documentElement.style.setProperty('--card', themeModes.light.card)
                    document.documentElement.style.setProperty('--border', themeModes.light.border)
                    document.documentElement.style.setProperty('--input', themeModes.light.input)
                    document.documentElement.style.setProperty('--control', themeModes.light.control)
                    document.documentElement.style.setProperty('--control-hover', themeModes.light.controlHover)
                }
            }
            const isDark = mediaQuery.matches
            if (isDark == true) {
                document.documentElement.style.setProperty('--background', themeModes.dark.background)
                document.documentElement.style.setProperty('--foreground', themeModes.dark.foreground)
                document.documentElement.style.setProperty('--card', themeModes.dark.card)
                document.documentElement.style.setProperty('--border', themeModes.dark.border)
                document.documentElement.style.setProperty('--input', themeModes.dark.input)
                document.documentElement.style.setProperty('--control', themeModes.dark.control)
                document.documentElement.style.setProperty('--control-hover', themeModes.dark.controlHover)



            } else if (isDark == false) {
                document.documentElement.style.setProperty('--background', themeModes.light.background)
                document.documentElement.style.setProperty('--foreground', themeModes.light.foreground)
                document.documentElement.style.setProperty('--card', themeModes.light.card)
                document.documentElement.style.setProperty('--border', themeModes.light.border)
                document.documentElement.style.setProperty('--input', themeModes.light.input)
                document.documentElement.style.setProperty('--control', themeModes.light.control)
                document.documentElement.style.setProperty('--control-hover', themeModes.light.controlHover)




            }
            mediaQuery.addEventListener('change', handleChange)
            return () => {
                mediaQuery.removeEventListener('change', handleChange)
            }

        }

    }, [themeMode])

    useLayoutEffect(() => {
        if (!isLoaded) return
        localStorage.setItem('themeMode', themeMode)
    }, [themeMode, isLoaded])

    return (
        <ThemeContext.Provider value={{ accentColor, setAccentColor, themeMode, setThemeMode }}>{children}</ThemeContext.Provider>
    )

}



export function useTheme() {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider')
    }

    return context
}