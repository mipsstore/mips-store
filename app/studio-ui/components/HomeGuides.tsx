import React from 'react';
import type { Locale } from '../shared/commerce';

export type HomeGuide = { slug: string; title: string };

const copy = {
  title: { fr: 'Sabot homme au Maroc : bien choisir', ar: 'صابو رجالي بالمغرب: كيف تختار', en: 'Men’s clogs in Morocco: how to choose' },
  text: {
    fr: (price: number, sizes: string) => `MIPS STORE vend en ligne des sabots homme en suède et liège, cousus tout autour, ${sizes}. La paire est à ${price} MAD, avec livraison gratuite partout au Maroc et paiement à la livraison.`,
    ar: (price: number, sizes: string) => `يبيع MIPS STORE عبر الإنترنت صابو رجالي من الجلد السويدي والفلين، مخيط بالكامل، ${sizes}. ثمن الزوج ${price} درهم، مع توصيل مجاني لكل مدن المغرب والدفع عند الاستلام.`,
    en: (price: number, sizes: string) => `MIPS STORE sells men’s suede and cork clogs online, stitched all around, ${sizes}. A pair costs ${price} MAD, with free delivery across Morocco and cash on delivery.`,
  },
  all: { fr: 'Voir tous les conseils', ar: 'عرض كل النصائح', en: 'See all guides' },
};

/** Short text and links to the articles, so visitors and search engines find them from the home page. */
export const HomeGuides: React.FC<{ guides: HomeGuide[]; locale: Locale; priceMad: number; sizes: string[] }> = ({ guides, locale, priceMad, sizes }) => {
  if (!priceMad || !sizes.length) return null;
  const [first, last] = [sizes[0], sizes[sizes.length - 1]];
  const range = {
    fr: first === last ? `en pointure ${first}` : `du ${first} au ${last}`,
    ar: first === last ? `بمقاس ${first}` : `بمقاسات من ${first} إلى ${last}`,
    en: first === last ? `in size ${first}` : `in sizes ${first} to ${last}`,
  }[locale];
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto" data-testid="home-guides">
      <h2 className="font-condensed text-3xl sm:text-4xl font-extrabold uppercase text-[#141413] [text-wrap:balance]">{copy.title[locale]}</h2>
      <p className="mt-3 text-sm sm:text-base text-[#4A453E] leading-relaxed">{copy.text[locale](priceMad, range)}</p>
      {guides.length > 0 && (
        <>
          <ul className="mt-6 border-t border-[#E6DFCE]">
            {guides.map((guide) => (
              <li key={guide.slug} className="border-b border-[#E6DFCE]">
                <a href={`/${locale}/blog/${guide.slug}`} className="block py-3.5 text-sm font-semibold text-[#141413] hover:underline underline-offset-4">{guide.title}</a>
              </li>
            ))}
          </ul>
          <a href={`/${locale}/blog`} className="inline-block mt-5 text-xs font-semibold text-[#141413] underline underline-offset-4">{copy.all[locale]}</a>
        </>
      )}
    </section>
  );
};
