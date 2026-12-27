import {storefront} from '@/lib/db'
import {publishedPosts} from '@/lib/blog-store'
import {homeSeo,siteUrl} from '@/lib/seo'
import {llmsText} from '@/lib/llms'

export const dynamic='force-dynamic'

/** Store summary for AI assistants (https://llmstxt.org), always built from the current catalogue. */
export async function GET(){
  const [data,posts]=await Promise.all([storefront(),publishedPosts()])
  return new Response(llmsText({site:siteUrl(),summary:homeSeo.description.fr,posts,...data}),{headers:{'Content-Type':'text/plain; charset=utf-8'}})
}
