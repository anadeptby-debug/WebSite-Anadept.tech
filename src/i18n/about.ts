// Страница «О нас» (/about/). Только реальные факты: пустые блоки (история, команда) на сайте не показываются.
// Двое специалистов: заполните duo.people – имя, роль, 2–3 факта об опыте (bio), ссылки; фото кладите в public/team/ и укажите photo: '/team/имя.jpg' (4:5, по плечи).
// История: укажите год основания и вехи в story – блок появится сам.
import type { Lang } from './content';

type Person = { name: string; role: string; bio: string; photo?: string; links?: { label: string; href: string }[] };

export type AboutPage = {
  title: string;
  lead: string;
  origin: { title: string; text: string[] };
  story: { title: string; founded?: string; milestones: { year: string; t: string }[] };
  principlesTitle: string;
  principles: { t: string; d: string }[];
  duo: { title: string; lead: string; stat: { v: string; l: string }; photoSlot: string; people: Person[] };
  casesTitle: string;
  casesMore: string;
  securityTitle: string;
  cta: { title: string; btn: string; alt: string };
};

const ru: AboutPage = {
  title: 'О нас',
  lead: 'Anadept – команда инженеров из Минска. Помогаем компаниям избавиться от рутины: автоматизируем процессы, внедряем ИИ-ассистентов и связываем системы между собой. Результат подтверждаем замером «до и после».',
  origin: {
    title: 'Кто мы',
    text: [
      'Мы не пришли в ИИ вслед за модой. Больше 10 лет общего опыта в автоматизации и бизнес-системах – учёт, CRM, интеграции, отчётность – научили нас видеть, где компании теряют время и деньги на ручной работе.',
      'ИИ для нас – следующий шаг этой работы, а не новая профессия: инструмент, которым мы убираем рутину там, где она стоит денег, и не ломаем то, что уже работает.',
    ],
  },
  story: { title: 'Как мы росли', founded: '', milestones: [] },
  principlesTitle: 'Как мы работаем',
  principles: [
    { t: 'Говорим, когда автоматизация не нужна', d: 'Если задача не окупится или хватит готового сервиса, честно скажем об этом на бесплатной консультации.' },
    { t: 'Начинаем с замера', d: 'Считаем, сколько процесс стоит сейчас. Без измеримой цели проект не берём.' },
    { t: 'Один процесс за раз', d: 'Начинаем с пилота на одном процессе, подтверждаем результат замером «до и после» и только потом масштабируем.' },
    { t: 'Не ломаем привычную работу', d: 'Встраиваемся в ваши 1С и CRM. Сотрудники и бухгалтерия продолжают работать как раньше.' },
    { t: 'Платите по этапам', d: 'Каждый этап – отдельный договор. Можно остановиться после любого, без долгих обязательств.' },
    { t: 'Всё остаётся у вас', d: 'Код, доступы и обученный сотрудник – у вас. После запуска остаёмся на поддержке, если она нужна.' },
  ],
  duo: {
    title: 'За результат отвечаем мы',
    lead: 'Мы ведём проект от первого разговора до работающей системы и отвечаем за срок, качество и итог. Под задачу подключаем нужных специалистов, а вам не приходится собирать подрядчиков самому.',
    stat: { v: '10+', l: 'лет общего опыта в автоматизации, бизнес-системах и внедрении ИИ' },
    photoSlot: 'Фото',
    people: [
      { name: '', role: 'Сооснователь', bio: '' },
      { name: '', role: 'Сооснователь', bio: '' },
    ],
  },
  casesTitle: 'Что мы уже сделали',
  casesMore: 'Читать кейс',
  securityTitle: 'Данные и безопасность',
  cta: { title: 'Познакомимся на бесплатной консультации: 60 минут, разберём один ваш процесс и честно скажем, стоит ли его автоматизировать.', btn: 'Записаться на консультацию', alt: 'Или напишите в Telegram' },
};

const en: AboutPage = {
  title: 'About us',
  lead: 'Anadept is a team of engineers from Minsk. We help companies get rid of routine: we automate processes, deploy AI assistants and connect systems. We confirm results with a before-and-after measurement.',
  origin: {
    title: 'Who we are',
    text: [
      'We didn’t come to AI following a trend. More than 10 years of combined experience in automation and business systems – accounting, CRM, integrations, reporting – taught us to see where companies lose time and money on manual work.',
      'For us AI is the next step of that work, not a new profession: a tool to remove routine where it costs money, without breaking what already works.',
    ],
  },
  story: { title: 'How we grew', founded: '', milestones: [] },
  principlesTitle: 'How we work',
  principles: [
    { t: 'We tell you when automation isn’t needed', d: 'If a task won’t pay off or an off-the-shelf tool is enough, we’ll say so honestly on the free consultation.' },
    { t: 'We start with a measurement', d: 'We calculate what the process costs today. No measurable goal, no project.' },
    { t: 'One process at a time', d: 'We start with a pilot on one process, confirm the result with a before-and-after measurement, and only then scale.' },
    { t: 'No disruption to how you work', d: 'We build into your 1C and CRM. Staff and accounting keep working as before.' },
    { t: 'Pay per stage', d: 'Every stage is a separate contract. Stop after any of them – no long commitments.' },
    { t: 'Everything stays with you', d: 'Code, access and a trained owner are yours. After launch we stay on for support if you need it.' },
  ],
  duo: {
    title: 'We answer for the result',
    lead: 'We take a project from the first conversation to a working system and answer for timing, quality and outcome. We bring in the right specialists for the task, so you don’t have to assemble contractors yourself.',
    stat: { v: '10+', l: 'years of combined experience in automation, business systems and AI deployment' },
    photoSlot: 'Photo',
    people: [
      { name: '', role: 'Co-founder', bio: '' },
      { name: '', role: 'Co-founder', bio: '' },
    ],
  },
  casesTitle: 'What we have done',
  casesMore: 'Read the case',
  securityTitle: 'Data & security',
  cta: { title: 'Let’s meet on a free consultation: 60 minutes to look at one of your processes and tell you honestly whether to automate it.', btn: 'Book a consultation', alt: 'Or message us on Telegram' },
};

export const about: Record<Lang, AboutPage> = { ru, en };
