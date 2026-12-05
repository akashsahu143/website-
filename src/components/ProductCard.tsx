import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: ProductItem;
  sectorName: string;
  subcategoryName: string;
}

export function ProductCard({ product, sectorName, subcategoryName }: ProductCardProps) {
  const detailUrl = `/products/${product.sectorSlug}/${product.subcategorySlug}/${product.slug}`;
  const quoteUrl = `/request-quote?sector=${encodeURIComponent(sectorName)}&category=${encodeURIComponent(
    subcategoryName
  )}&product=${encodeURIComponent(product.name)}`;

  return (
    <article className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164E91]/40 hover:shadow-md">
      <Link
        to={detailUrl}
        className="block aspect-[4/3] bg-white border-b border-slate-100 p-4 overflow-hidden"
      >
        <SmartImage
          src={product.image}
          alt={`${product.name} — ${subcategoryName} by Mansa Enterprises`}
          fallbackLabel={product.name}
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <p className="text-xs text-[#526074] truncate">
          {subcategoryName}
          {product.brandNote ? ' · TEXON' : ''}
        </p>
        <h3 className="mt-1 text-base font-bold text-[#092D62] group-hover:text-[#164E91] transition-colors line-clamp-2">
          <Link to={detailUrl}>{product.name}</Link>
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#526074] leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={detailUrl}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to={quoteUrl}
            className="px-3 py-1.5 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
