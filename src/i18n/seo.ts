// Заголовки и описания для поисковиков и ИИ-ответов. Только факты, которые уже есть на сайте.
// Title до ~60 символов, description до ~160: так их не обрезают в выдаче.
import type { Lang } from './content';

export type PageSeo = { title: string; description: string };

export const seo: Record<Lang, Record<string, PageSeo>> = {
  ru: {
    '': {
      title: 'Anadept – автоматизация бизнес-процессов и ИИ, Минск',
      description: 'Команда инженеров из Минска: автоматизируем процессы, внедряем ИИ-агентов, интегрируем 1С, CRM и ERP. Бесплатная консультация – 60 минут.',
    },
    services: {
      title: 'Услуги: автоматизация и внедрение ИИ – Anadept',
      description: 'Автоматизация процессов, ИИ-решения, интеграция 1С, CRM и ERP, локальные модели. Шесть направлений, оплата по этапам, код остаётся у вас.',
    },
    cases: {
      title: 'Кейсы автоматизации и ИИ в бизнесе – Anadept',
      description: 'Реальные проекты: продажи, работа с сотрудниками, боты, документы и учёт, производство. Результаты подтверждены замером «до и после».',
    },
    demo: {
      title: 'Демо: разбор вашего процесса за минуту – Anadept',
      description: 'Опишите процесс своими словами – ИИ найдёт узкие места, предложит, что передать агенту, и оценит, сколько часов в месяц можно вернуть.',
    },
    process: {
      title: 'Как мы работаем: четыре шага от консультации до запуска – Anadept',
      description: 'Консультация, аудит, пилот, запуск. Каждый этап – отдельный договор и оплата, после любого можно остановиться. Код и доступы – ваши.',
    },
    about: {
      title: 'О нас: команда инженеров из Минска – Anadept',
      description: 'Больше 10 лет общего опыта в автоматизации и бизнес-системах: учёт, CRM, интеграции. Как мы работаем, ответы на частые вопросы.',
    },
    contact: {
      title: 'Контакты и заявка на консультацию – Anadept',
      description: 'Расскажите про один процесс – за 60 минут поймём, стоит ли его автоматизировать. Telegram @anadept, почта hello@anadept.by.',
    },
  },
  en: {
    '': {
      title: 'Anadept – business process automation and AI, Minsk',
      description: 'A team of engineers from Minsk: we automate processes, deploy AI agents and integrate 1C, CRM and ERP. Free 60-minute consultation.',
    },
    services: {
      title: 'Services: automation and AI implementation – Anadept',
      description: 'Process automation, AI solutions, 1C, CRM and ERP integration, local models. Six directions, pay by stages, the code stays with you.',
    },
    cases: {
      title: 'Automation and AI case studies – Anadept',
      description: 'Real projects: sales, staff support, bots, documents and accounting, production. Results confirmed by a before-and-after measurement.',
    },
    demo: {
      title: 'Demo: your process analysed in a minute – Anadept',
      description: 'Describe a process in your own words – AI finds the bottlenecks, suggests what to hand to an agent and estimates the hours you could get back each month.',
    },
    process: {
      title: 'How we work: four steps from consultation to launch – Anadept',
      description: 'Consultation, audit, pilot, launch. Each stage is a separate contract and payment, and you can stop after any of them. Code and access are yours.',
    },
    about: {
      title: 'About us: a team of engineers from Minsk – Anadept',
      description: 'Over 10 years of combined experience in automation and business systems: accounting, CRM, integrations. How we work, answers to common questions.',
    },
    contact: {
      title: 'Contact and consultation request – Anadept',
      description: 'Tell us about one process – in 60 minutes we will tell you whether it is worth automating. Telegram @anadept, email hello@anadept.by.',
    },
  },
};

/** Обрезает текст по границе предложения или слова, чтобы описание не обрывалось на полуслове. */
export function excerpt(text: string, max = 158): string {
  const s = text.replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const dot = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (dot > max * 0.3) return cut.slice(0, dot + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\-–]$/, '') + '…';
}
