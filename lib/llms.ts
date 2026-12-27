import type {Contact,Product,Shipping,Variant} from './content'
import type {BlogPost} from './blog'

const line=(value:string)=>value.replace(/\s+/g,' ').trim()
/** Only facts the store publishes: nothing is stated when the data is missing. */
export function llmsText({site,summary,products,variants,shipping,contact,posts}:
  {site:string;summary:string;products:Product[];variants:Variant[];shipping:Shipping[];contact:Contact;posts:BlogPost[]}){
  const nationwide=shipping.find(option=>option.code==='morocco'&&option.active)
  const items=products.filter(product=>product.active).map(product=>{
    const own=variants.filter(v=>v.product===product.slug&&v.active),prices=[...new Set(own.map(v=>v.price))].sort((a,b)=>a-b)
    const sizes=[...new Set(own.filter(v=>v.stock>0).map(v=>v.size))].sort((a,b)=>a-b)
    const facts=[prices.length?(prices.length>1?prices[0]+' à '+prices[prices.length-1]:prices[0])+' MAD':'',
      own.length?(sizes.length?'pointures en stock : '+sizes.join(', '):'rupture de stock'):''].filter(Boolean).join(' ; ')
    return `- [${line(product.title.fr)}](${site}/fr/product/${product.slug})${facts?': '+facts:''}`
  })
  return [
    '# MIPS STORE','',
    '> '+line(summary),'',
    '- Pays : Maroc. Prix en dirhams marocains (MAD).',
    '- Langues du site : français, arabe, anglais.',
    '- Paiement : à la livraison.',
    ...(nationwide?['- Livraison au Maroc : '+(nationwide.fee===0?'gratuite':nationwide.fee+' MAD'+(nationwide.free_from?', gratuite à partir de '+nationwide.free_from+' MAD':''))+'.']:[]),
    ...(contact.whatsapp?['- WhatsApp : +'+contact.whatsapp]:[]),
    ...(contact.email?['- E-mail : '+contact.email]:[]),
    '','## Produits','',...items,
    '','## Conseils et actualités','',...posts.map(post=>`- [${line(post.title.fr)}](${site}/fr/blog/${post.slug})${post.excerpt.fr?': '+line(post.excerpt.fr):''}`),
    '','## Informations','',
    `- [Guide des pointures](${site}/fr/size-guide)`,
    `- [Politique de livraison](${site}/fr/pages/shipping)`,
    `- [Retours et remboursements](${site}/fr/pages/returns)`,
    `- [Version arabe](${site}/ar) ; [version anglaise](${site}/en)`,'',
  ].join('\n')
}
