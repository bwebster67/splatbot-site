import { getCollection } from 'astro:content';
export const href = (path = '') => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
export const docs = async () => (await getCollection('docs', ({ data }) => !data.draft))
  .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
export const progress = async () => (await getCollection('progress', ({ data }) => !data.draft))
  .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
export const dateLabel = (date: Date) => date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
