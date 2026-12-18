import { getCollection, getEntry, render, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

const order = ['current', 'university', 'personal'];

/** All visible projects in display order. */
export async function sortedProjects() {
  return (await getCollection('projects', (p) => !p.data.hidden)).sort(
    (x, y) => order.indexOf(x.data.category) - order.indexOf(y.data.category) || x.data.order - y.data.order,
  );
}

/** A project's fields in the given language (German falls back to English where no translation exists). */
export async function localize(project: CollectionEntry<'projects'>, lang: Lang) {
  const en = project.data;
  if (lang === 'en') return { data: en, Content: (await render(project)).Content };
  const de = await getEntry('projectsDe', project.id);
  if (!de) return { data: en, Content: (await render(project)).Content };
  const t = de.data;
  const data = {
    ...en,
    title: t.title ?? en.title,
    client: t.client ?? en.client,
    team: t.team ?? en.team,
    status: t.status ?? en.status,
    summary: t.summary ?? en.summary,
    coverAlt: t.coverAlt ?? en.coverAlt,
    brief: t.brief ?? en.brief,
    tasks: t.tasks ?? en.tasks,
    result: t.result ?? en.result,
    gallery: en.gallery.map((g, i) => (t.captions[i] ? { image: g.image, alt: t.captions[i] } : g)),
    videos: en.videos.map((v, i) => ({ ...v, title: t.videoTitles[i] ?? v.title })),
    downloads: en.downloads.map((d, i) => ({ ...d, label: t.downloadLabels[i] ?? d.label })),
  };
  const hasBody = (de.body ?? '').trim().length > 0;
  return { data, Content: (await render(hasBody ? de : project)).Content };
}
