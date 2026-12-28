/**
 * X4 (international content infrastructure): the data of the English blog hub (/en/blog/).
 *
 * The hub LISTS English guides that already exist - it does not copy or re-host them, and it changes nothing on their pages
 * (their URLs stay /blog/<id>/<english-slug>/ with the hreflang he/en pair they already have). Title, description, date and
 * URL slug are read from src/lib/posts.js, so a renamed post can never leave a stale title or a broken link here.
 *
 * A post is listed only after its English text was read in full (BLOG_REVIEWED_AT). scripts/regression/check-facts.js (checkBlog)
 * keeps the rule: English title + description + body present, no shekel price, no "BSP", no Israel-only wording, no unsupported
 * superlative or statistic. Posts that quote shekel prices, describe Israel-only services, make a claim that is not supported,
 * carry an outdated rule (for example the old messaging-tier numbers) or are thin are NOT listed - they stay where they are.
 * To add a guide: read its English text, add its id to a group below, update BLOG_REVIEWED_AT, run scripts/regression/run-all.js.
 *
 * Server-side only (it imports every post): import it from server components and Node scripts, never from a client component.
 */
import posts, { getSeoUrl } from '../posts.js';

export const BLOG_PATH = '/en/blog/';

/** The day the English text of every listed post was last read in full (check-facts warns when it is older than 150 days). */
export const BLOG_REVIEWED_AT = '2026-12-28';

/** Groups of the hub, in display order. `postIds` are ids in posts.js; the order inside a group is the display order. */
export const BLOG_GROUPS = [
  {
    id: 'ai-agents',
    title: 'AI agents and MCP',
    intro: 'How the Model Context Protocol lets an AI assistant send WhatsApp messages, how to connect Claude, Cursor and other MCP clients to the Gambot server, and what else Gambot connects to.',
    postIds: [43, 41, 42],
  },
  {
    id: 'platform',
    title: 'WhatsApp Business Platform: rules and account health',
    intro: 'How Meta classifies message templates, what to do when a WhatsApp Business account is blocked, how the verification badges work, and how Coexistence keeps the Business app in use.',
    postIds: [50, 40, 39],
  },
];

/** Every id the hub lists (flat, in display order). */
export const FEATURED_POST_IDS = BLOG_GROUPS.flatMap((g) => g.postIds);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const loc = (value, lang) => (value && typeof value === 'object' ? value[lang] : undefined);

/** "2026-09-14T10:00:00+03:00" or "2026-06-07" -> { iso: "2026-09-14", label: "Sep 14, 2026" } (no Date object: no time-zone drift). */
export function postDate(post) {
  const raw = String(post.publishedDate || post.date || '');
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return { iso: `${m[1]}-${m[2]}-${m[3]}`, label: `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` };
}

/** The English version of a post as the hub shows it, or null when the post has no usable English version. */
export function englishPostEntry(post) {
  const title = loc(post.title, 'en');
  const description = loc(post.description, 'en');
  if (!title || !description) return null;
  return {
    id: post.id,
    title,
    description,
    category: post.category || '',
    date: postDate(post),
    path: `/blog/${post.id}/${getSeoUrl(title)}/`,
  };
}

/** The hub's groups with every post resolved: [{ id, title, intro, posts: [entry] }]. Throws on an unknown id (a wrong id must fail loudly). */
export function featuredGroups() {
  return BLOG_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    intro: group.intro,
    posts: group.postIds.map((id) => {
      const post = posts.find((p) => p.id === id);
      const entry = post && englishPostEntry(post);
      if (!entry) throw new Error(`enSite/blog.js: post ${id} has no English version`);
      return entry;
    }),
  }));
}
