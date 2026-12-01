// Структурированные данные (JSON-LD) для поисковиков и ИИ-ответов.
// Только то, что есть на сайте и в knowledge/company.md: ничего не выдумываем (нет телефона, года основания, адреса офиса).
import type { Lang } from '../i18n/content';

export const ORG_NAME = 'Anadept';
export const EMAIL = 'hello@anadept.by';
export const TELEGRAM = 'https://t.me/anadept';

const abs = (site: URL, path: string) => new URL(path, site).href;

export const orgId = (site: URL) => `${site.origin}/#organization`;

export function organization(site: URL, lang: Lang, logoPath: string) {
  const ru = lang === 'ru';
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId(site),
    name: ORG_NAME,
    url: abs(site, '/'),
    logo: abs(site, logoPath),
    image: abs(site, logoPath),
    description: ru
      ? 'Команда инженеров из Минска: автоматизация бизнес-процессов, внедрение ИИ-агентов, интеграции с 1С, CRM и ERP.'
      : 'A team of engineers from Minsk: business process automation, AI agent implementation, 1C, CRM and ERP integrations.',
    email: EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: ru ? 'Минск' : 'Minsk', addressCountry: 'BY' },
    areaServed: [{ '@type': 'Country', name: 'Belarus' }, { '@type': 'Country', name: 'Russia' }],
    knowsLanguage: ['ru', 'en'],
    knowsAbout: ru
      ? ['Автоматизация бизнес-процессов', 'Внедрение ИИ в бизнес', 'ИИ-агенты и чат-боты', 'Интеграция 1С, CRM и ERP', 'Локальные языковые модели']
      : ['Business process automation', 'AI implementation for business', 'AI agents and chatbots', '1C, CRM and ERP integration', 'Local language models'],
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: ru ? 'консультации' : 'sales',
      email: EMAIL,
      url: TELEGRAM,
      availableLanguage: ['Russian', 'English'],
    }],
    sameAs: [TELEGRAM],
  };
}

export function website(site: URL, lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${site.origin}/#website`,
    url: abs(site, '/'),
    name: ORG_NAME,
    inLanguage: ['ru', 'en'],
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  };
}

export function service(site: URL, o: { name: string; description: string; url: string; lang: Lang }) {
  return {
    '@type': 'Service',
    name: o.name,
    description: o.description,
    url: o.url,
    inLanguage: o.lang,
    provider: { '@id': orgId(site) },
    areaServed: [{ '@type': 'Country', name: 'Belarus' }, { '@type': 'Country', name: 'Russia' }],
  };
}

export function article(site: URL, o: { headline: string; description: string; url: string; lang: Lang; image?: string }) {
  return {
    '@type': 'Article',
    headline: o.headline,
    description: o.description,
    url: o.url,
    mainEntityOfPage: o.url,
    inLanguage: o.lang,
    ...(o.image ? { image: o.image } : {}),
    author: { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
  };
}

export const graph = (nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
