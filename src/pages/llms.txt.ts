import type { APIRoute } from 'astro';
import { dict } from '../i18n/content';
import { services } from '../i18n/services';
import { cases } from '../i18n/cases';
import { seo, excerpt } from '../i18n/seo';
import { lurl } from '../lib/url';
import { EMAIL, TELEGRAM } from '../lib/schema';

// llms.txt: краткая карта сайта простым текстом для ИИ-систем. Собирается из тех же данных, что и страницы.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://anadept.tech');
  const abs = (path: string) => new URL(path, origin).href;
  const t = dict.ru;
  const link = (title: string, path: string, note: string) => `- [${title}](${abs(path)}): ${note}`;

  const text = `# Anadept

> ${seo.ru[''].description}

Anadept – команда инженеров из Минска (Беларусь). Работаем с компаниями в Беларуси и России: автоматизация бизнес-процессов, ИИ-агенты и чат-боты, интеграции с 1С, CRM и ERP, локальные языковые модели. Стоимость считаем под задачу после бесплатной консультации, оплата по этапам, код и доступы остаются у клиента. Сайт на двух языках: русский и английский (/en/).

## Услуги
${services.ru.map((s, i) => link(t.services.items[i].t, lurl('ru', `/services/${s.slug}/`), excerpt(s.lead, 200))).join('\n')}

## Кейсы
${cases.ru.map((c) => link(c.card.title, lurl('ru', `/cases/${c.slug}/`), excerpt(c.lead, 200))).join('\n')}

## О компании
${link('Как мы работаем', lurl('ru', '/process/'), seo.ru.process.description)}
${link('О нас и частые вопросы', lurl('ru', '/about/'), seo.ru.about.description)}
${link('Демо: разбор процесса', lurl('ru', '/demo/'), seo.ru.demo.description)}
${link('Контакты', lurl('ru', '/contact/'), seo.ru.contact.description)}

## Контакты
- Telegram: ${TELEGRAM}
- Почта: ${EMAIL}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
