import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

// Everything here runs at build time only. A missing required field or a
// malformed date throws, which fails `next build` with a message naming the
// file and the field.

const ROOT = path.join(process.cwd(), 'content');

export type Home = {
  name: string;
  tagline: string;
  footer?: string;
  links: { email?: string; linkedin?: string; github?: string; instagram?: string };
};

export type Project = { title: string; blurb: string; href: string; result?: string; date?: string };

export type Experience = {
  title: string;
  org: string;
  start?: string;
  end?: string;
  photos: string[];
  alt?: string;
  body: string[];
};

export type Writing = { title: string; date: string; venue?: string; href: string; status?: string };

type Data = Record<string, unknown>;

function fail(file: string, field: string, problem: string): never {
  throw new Error(`Content error in ${file}: field "${field}" ${problem}.`);
}

// YAML turns 2026 into a number and 2026-07-15 into a Date, so normalise first.
function asText(v: unknown): string | undefined {
  if (v === undefined || v === null) return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v).trim();
  return s === '' ? undefined : s;
}

function required(d: Data, file: string, field: string): string {
  const v = asText(d[field]);
  if (!v) fail(file, field, 'is missing');
  return v;
}

const DATE = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;

function date(d: Data, file: string, field: string, need: boolean, allowPresent = false) {
  const v = need ? required(d, file, field) : asText(d[field]);
  if (v === undefined) return undefined;
  if (allowPresent && v.toLowerCase() === 'present') return 'present';
  if (!DATE.test(v)) fail(file, field, `has a malformed date "${v}" (use YYYY-MM)`);
  return v;
}

// Split the body on blank lines into paragraphs.
export function paragraphs(body: string): string[] {
  return body
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s*\r?\n\s*/g, ' ').trim())
    .filter(Boolean);
}

function readDir(dir: string) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const file = `content/${dir}/${f}`;
      const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'));
      return { file, data: data as Data, content };
    });
}

// Sort key: "present" beats any date; missing dates sink.
const key = (v?: string) => (v === 'present' ? '9999' : v ?? '0000');

export function getHome(): Home {
  const file = 'content/home.md';
  const { data } = matter(fs.readFileSync(path.join(ROOT, 'home.md'), 'utf8'));
  const d = data as Data;
  const links = (d.links ?? {}) as Data;
  return {
    name: required(d, file, 'name'),
    tagline: required(d, file, 'tagline'),
    footer: asText(d.footer),
    links: {
      email: asText(links.email),
      linkedin: asText(links.linkedin),
      github: asText(links.github),
      instagram: asText(links.instagram),
    },
  };
}

export function getProjects(): Project[] {
  return readDir('projects')
    .map(({ file, data }) => ({
      title: required(data, file, 'title'),
      blurb: required(data, file, 'blurb'),
      href: required(data, file, 'href'),
      result: asText(data.result),
      date: date(data, file, 'date', false),
    }))
    .sort((a, b) => key(b.date).localeCompare(key(a.date)));
}

export function getExperience(): Experience[] {
  return readDir('experience')
    .map(({ file, data, content }) => {
      const photos = Array.isArray(data.photos) ? data.photos.map(String) : data.photos ? [String(data.photos)] : [];
      if (photos.length > 2) fail(file, 'photos', 'has more than 2 photos');
      for (const p of photos) {
        if (!fs.existsSync(path.join(process.cwd(), 'public', 'experience', p))) {
          fail(file, 'photos', `points to "${p}", which is not in public/experience/`);
        }
      }
      const alt = asText(data.alt);
      if (photos.length && !alt) fail(file, 'alt', 'is missing (required when photos are set)');
      return {
        title: required(data, file, 'title'),
        org: required(data, file, 'org'),
        start: date(data, file, 'start', false),
        end: date(data, file, 'end', false, true),
        photos,
        alt,
        body: paragraphs(content),
      };
    })
    // Newest start first; entries without a start (e.g. education) go last.
    .sort((a, b) => key(b.start).localeCompare(key(a.start)) || key(b.end).localeCompare(key(a.end)));
}

export function getWriting(): Writing[] {
  return readDir('writing')
    .map(({ file, data }) => ({
      title: required(data, file, 'title'),
      date: date(data, file, 'date', true) as string,
      venue: asText(data.venue),
      href: required(data, file, 'href'),
      status: asText(data.status),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(v: string): string {
  if (v === 'present') return 'Present';
  const [y, m] = v.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

export function formatRange(start?: string, end?: string): string | undefined {
  if (start && end) return `${formatDate(start)} to ${formatDate(end)}`;
  if (start) return `From ${formatDate(start)}`;
  if (end) return formatDate(end);
  return undefined;
}
