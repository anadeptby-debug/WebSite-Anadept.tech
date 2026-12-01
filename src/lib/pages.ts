// Список всех страниц сайта: нужен и для генерации страниц, и для sitemap.xml, и для llms.txt
import { cases } from '../i18n/cases';
import { services } from '../i18n/services';

export const pages = ['', 'services', 'cases', 'demo', 'process', 'about', 'contact', ...cases.ru.map((c) => `cases/${c.slug}`), ...services.ru.map((s) => `services/${s.slug}`)];
