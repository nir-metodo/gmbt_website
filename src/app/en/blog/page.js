import BlogIndexPage, { BLOG_TITLE, BLOG_DESCRIPTION } from '@/components/EnglishBlog/BlogIndexPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/blog/', {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  keywords: 'Gambot blog, WhatsApp Business API guides, WhatsApp MCP server, WhatsApp message templates, WhatsApp Business Platform, Official Meta Partner',
});

export default function EnglishBlogRoute() {
  return <BlogIndexPage />;
}
