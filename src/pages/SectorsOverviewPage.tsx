import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';

export function SectorsOverviewPage() {
  const { sectors } = useCatalog();

  useDocumentMeta({
    title: 'Our Sectors – Mansa Enterprises',
    description:
      'Explore all 12 business sectors of Mansa Enterprises: Furniture (TEXON), Hospital & Surgical, Agriculture, Rural Development, Sports, Hotel & Hospitality, IT & Solar, Kitchen & Utensils, Uniform Solutions, Office Supplies & Stationery, Industrial Engineering, and Packaging & Warehousing.',
  });

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Sectors' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight">
            Our Sectors
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/80 max-w-3xl">
            Dedicated manufacturing and institutional procurement portfolios serving schools, hospitals,
            government departments, cooperatives, hospitality properties, and industrial buyers.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {sectors.map((sector) => (
            <article
              key={sector.slug}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <Link
                to={`/sectors/${sector.slug}`}
                className="lg:col-span-4 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-6 flex items-center justify-center"
              >
                <div className="w-full aspect-[4/3]">
                  <SmartImage
                    src={sector.heroImage}
                    alt={sector.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </Link>
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-[#092D62]">
                    <Link to={`/sectors/${sector.slug}`} className="hover:text-[#164E91] transition-colors">
                      {sector.name}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-[#526074] leading-relaxed">{sector.description}</p>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-[#202938] mb-2">Subcategories:</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                        {sector.subcategories.map((sub) => (
                          <Link
                            key={sub.slug}
                            to={`/sectors/${sector.slug}/${sub.slug}`}
                            className="text-[#164E91] hover:text-[#092D62] hover:underline"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] transition-colors"
                    >
                      Explore Sector
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/request-quote?sector=${encodeURIComponent(sector.name)}`}
                      className="text-sm font-semibold text-[#164E91] hover:text-[#092D62]"
                    >
                      Request Sector Quote →
                    </Link>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </section>
    </div>
  );
}
