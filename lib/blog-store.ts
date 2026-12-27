import 'server-only'
import type {SupabaseClient} from '@supabase/supabase-js'
import {service} from './db'
import {blogPrefix,defaultPosts,fromRows,isPublished,mergePosts,type BlogPost,type BlogRow} from './blog'

export const blogRows=(client:SupabaseClient)=>client.from('store_pages').select('slug,title,body,approved').like('slug',blogPrefix+'%').limit(1000)

/** Articles visitors can read. Without a database the built-in articles are shown. */
export async function publishedPosts():Promise<BlogPost[]>{
  const db=service()
  if(!db)return defaultPosts.filter(post=>isPublished(post))
  const {data,error}=await blogRows(db)
  // A failure must not bring back an article the store has hidden, nor answer 404 to search engines.
  if(error){console.error('Blog unavailable',{code:error.code});throw new Error('Blog unavailable')}
  return mergePosts(fromRows(data as BlogRow[])).filter(post=>isPublished(post))
}
