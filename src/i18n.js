import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'
i18n.use(initReactI18next).init({lng:'en',resources:{en:{translation:{}},ur:{translation:{}}},keySeparator:false,nsSeparator:false,interpolation:{escapeValue:false}})
// p(english, urdu): registers the Urdu text and returns the English key
export const p=(en,ur)=>{i18n.addResource('ur','translation',en,ur);return en}
export default i18n
