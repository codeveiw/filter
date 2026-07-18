/**
 * Barrel export for all global shared hooks.
 *
 * Usage:
 *   import { useLocalStorage, useDebounce, useTheme, useNavigateBack } from '@/hooks'
 */
export { useLocalStorage }   from './useLocalStorage'
export { useDebounce }       from './useDebounce'
export { useTheme, ThemeProvider } from './useTheme'
export { useNavigateBack }   from './useNavigateBack'
export { useLanguage, LanguageProvider } from './useLanguage'
