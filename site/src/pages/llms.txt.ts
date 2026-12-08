import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const entry = (name: string, path: string, note?: string) =>
  `- [${name}](${path})${note ? `: ${note}` : ''}`;

export const GET: APIRoute = async ({ site }) => {
  const base = `${site!.origin}/`;
  const divisions = await getCollection('divisions');
  const projects = await getCollection('projects');

  const locale = <T extends { id: string }>(entries: T[], lang: 'en' | 'az') =>
    entries.filter((e) => e.id.startsWith(`${lang}/`));

  const divisionLines = (lang: 'en' | 'az') =>
    locale(divisions, lang).map((d) =>
      entry(d.data.title, `${lang === 'az' ? 'az/' : ''}${d.data.key}/`, d.data.subtitle));

  const projectLines = (lang: 'en' | 'az') =>
    locale(projects, lang).map((p) =>
      entry(p.data.title, `${lang === 'az' ? 'az/' : ''}projects/${p.id.replace(`${lang}/`, '')}/`, p.data.summary));

  const body = `# Nagiyev Studio

> Multidisciplinary digital studio in Baku, Azerbaijan, led by Faik Nagiyev. AI-powered digital systems, product design and media production for businesses, organizations and public projects.

Base URL: ${base}

The site is bilingual: English at the root, Azerbaijani under \`/az/\`. Every page exists in both languages, and the two versions are equivalent.

Three directions, one studio: Digital Systems & AI (websites, portals, CRM logic, dashboards, fintech, automation and AI agent workflows), Product & Design (interface systems, branding, visual identity), Media Production (photography, video, event coverage, scientific and astronomy visuals).

Contact is direct — WhatsApp, Telegram and phone. There is no contact form, no client login and no account area.

## Directions

${divisionLines('en').join('\n')}

## Case studies

${projectLines('en').join('\n')}

## Studio

- [Selected Work](work/): full list of case studies across all three directions
- [Contact](contact/): WhatsApp, Telegram and phone, with response hours
- [Home](${base}): positioning, directions and selected work

## Azərbaycan dili

${entry('Ana səhifə', 'az/', 'Nagiyev Studio — rəqəmsal sistemlər, dizayn və media prodakşn')}
${divisionLines('az').join('\n')}
${entry('Seçilmiş işlər', 'az/work/', 'Bütün istiqamətlər üzrə işlər')}
${entry('Əlaqə', 'az/contact/', 'WhatsApp, Telegram və telefon')}
${projectLines('az').join('\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};