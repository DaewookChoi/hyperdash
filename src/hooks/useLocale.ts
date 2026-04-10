'use client'

import { useAppStore } from '@/store/app'
import { t, type Locale } from '@/lib/i18n'

export function useLocale() {
  const { locale, setLocale } = useAppStore()

  const translate = (path: string) => t(locale, path)

  const toggleLocale = () => {
    setLocale(locale === 'ko' ? 'en' : 'ko')
  }

  return { locale, setLocale, t: translate, toggleLocale }
}
