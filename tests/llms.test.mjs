import assert from 'node:assert/strict'
import {test} from 'node:test'
import {llmsText} from '../lib/llms.ts'

const t=fr=>({fr,ar:'',en:''}),v=(size,price,stock,active=true)=>({sku:'x'+size,product:'noir',size,price,stock,active})
const base={site:'https://mipsstore.com',summary:'Sabots homme.',shipping:[{code:'morocco',fee:0,free_from:null,active:true}],contact:{whatsapp:'212600000000',email:''},
  products:[{slug:'noir',title:t('Sabot\nnoir'),active:true},{slug:'cache',title:t('Caché'),active:false}],
  variants:[v(42,149,3),v(41,149,0),v(40,99,5,false)],posts:[{slug:'guide',title:t('Guide'),excerpt:t('Résumé')}]}

test('summary for AI assistants states current prices, stock and delivery only',()=>{
  const text=llmsText(base)
  assert.match(text,/^# MIPS STORE\n\n> Sabots homme\./)
  assert.ok(text.includes('- [Sabot noir](https://mipsstore.com/fr/product/noir): 149 MAD ; pointures en stock : 42\n'))
  assert.ok(text.includes('- [Guide](https://mipsstore.com/fr/blog/guide): Résumé'))
  assert.ok(text.includes('Livraison au Maroc : gratuite.')&&!text.includes('Caché')&&!text.includes('E-mail'))
  assert.ok(!llmsText({...base,shipping:[]}).includes('Livraison au Maroc'))
  assert.ok(llmsText({...base,variants:[v(42,149,0)]}).includes('rupture de stock'))
})
