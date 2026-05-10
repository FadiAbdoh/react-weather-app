
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "settings": "Settings",
            "language": "Language",
            "Feels Like": "Feels Like",
            "Humidity": "Humidity",
            "Wind Speed": "Wind Speed",
            "Pressure": "Pressure",
            "forecast_title": "5 Days Forecast",
            "degrees": "Degrees",
            "theme": "Theme",
            "dark": "Dark",
            "light": "Light",
            "search_placeholder": "Search city...",
            "city_not_found": 'City Not Founded',
        }
    },
    ar: {
        translation: {
            "settings": "الإعدادات",
            "language": "اللغة",
            "Feels Like": "درجة الحرارة المحسوسة",
            "Humidity": "الرطوبة",
            "Wind Speed": "سرعة الرياح",
            "Pressure": "الضغط الجوي",
            "forecast_title": "توقعات 5 أيام",
            "Search city": "البحث",
            "degrees": "وحدة الحرارة",
            "theme": "المظهر",
            "dark": "داكن",
            "light": "فاتح",
            "search_placeholder": "ابحث عن مدينة...",
            "city_not_found": 'المدينة غير موجودة',
        }
    }
};

i18n
    .use(LanguageDetector) // لاكتشاف لغة المتصفح تلقائياً
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "en", // اللغة الاحتياطية
        interpolation: {
            escapeValue: false 
        },
        detection: {
            order: ['localStorage', 'cookie', 'htmlTag', 'path', 'subdomain'], // الترتيب: يبحث أولاً في localStorage
            caches: ['localStorage'], // مكان حفظ اللغة بعد تغييرها
        },
    });

export default i18n;