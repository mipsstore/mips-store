import {tr,type Lang} from '@/lib/content'
import type {staff} from '@/lib/db'
import {defaultPosts,fromRows,isPublished,mergePosts,today,type BlogRow} from '@/lib/blog'
import {blogRows} from '@/lib/blog-store'
import {siteUrl} from '@/lib/seo'
import {BlogEditor} from './admin-blog-editor'
import {deleteBlogPost} from './blog-actions'

type Client=NonNullable<Awaited<ReturnType<typeof staff>>>['client']
const blank=()=>({fr:'',ar:'',en:''})

export async function BlogSection({lang,client}:{lang:Lang;client:Client}){
  const {data,error}=await blogRows(client)
  if(error)return <p className="admin-alert error" role="alert">{tr('Les articles n’ont pas pu être chargés. Actualisez la page.','تعذر تحميل المقالات. حدّث الصفحة.','The articles could not be loaded. Refresh the page.')[lang]}</p>
  const posts=mergePosts(fromRows((data??[]) as BlogRow[])),day=today()
  return <div className="admin-editor-list">
    <p>{tr('Un article visible est ajouté tout seul au sitemap que Google lit.','يُضاف المقال الظاهر تلقائياً إلى خريطة الموقع التي يقرأها جوجل.','A visible article is added automatically to the sitemap Google reads.')[lang]}</p>
    <details className="admin-add-record"><summary>{tr('Écrire un article','كتابة مقال','Write an article')[lang]} +</summary>
      <BlogEditor lang={lang} isNew post={{slug:'',title:blank(),excerpt:blank(),body:blank(),image:'',image_alt:blank(),active:false,published_on:day}}/></details>
    {posts.map(post=>{
      const live=isPublished(post,day)
      return <details key={post.slug}><summary className="admin-record-summary"><span className="admin-summary-row">
        <span className="admin-thumb">{post.image?<img src={post.image} alt="" loading="lazy" width={48} height={48}/>:<span aria-hidden="true">—</span>}</span>
        <span className="admin-summary-text"><b>{post.title[lang]||post.title.fr}</b><small dir="ltr">{post.published_on} · /blog/{post.slug}</small></span>
        <span className={'admin-status '+(live?'status-delivered':'status-new')}>{(live?tr('Publié','منشور','Published'):post.active?tr('Programmé','مجدول','Scheduled'):tr('Masqué','مخفي','Hidden'))[lang]}</span>
      </span></summary>
        {live&&<p><a href={siteUrl()+'/'+(post.title[lang]&&post.body[lang]?lang:'fr')+'/blog/'+post.slug} target="_blank" rel="noopener noreferrer">{tr('Voir l’article','عرض المقال','View article')[lang]} ↗</a></p>}
        <BlogEditor key={JSON.stringify(post)} lang={lang} post={post}/>
        {!defaultPosts.some(item=>item.slug===post.slug)&&<form className="blog-editor-delete" action={deleteBlogPost.bind(null,lang,post.slug)}>
          <label><input type="checkbox" name="confirm" value="yes" required/>{tr('Oui, supprimer définitivement cet article','نعم، احذف هذا المقال نهائياً','Yes, permanently delete this article')[lang]}</label>
          <button className="admin-logout">{tr('Supprimer','حذف','Delete')[lang]}</button></form>}
      </details>
    })}
  </div>
}
