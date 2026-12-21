import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Every text carries its English wording where it's used (`t(key, English)`),
// so Drawio starts in English with no language files. A language added later
// goes in `resources`.
void i18n.use(initReactI18next).init({
    lng: 'en',
    fallbackLng: 'en',
    resources: {},
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
})

export { i18n }
