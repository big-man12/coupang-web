export default function ProductCard({ product }: { product: any }) {
  // 가격 파싱 로직 (할인율/원가/최종가 분리)
  const priceLines = (product.price || '').split('\n');
  const discountMatch = priceLines[0]?.match(/(\d+%)/);
  const originalPrice = priceLines[0]?.replace(discountMatch?.[0] || '', '').trim();
  const finalPrice = priceLines[1] || priceLines[0] || '0원';

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        {discountMatch && (
          <div className="absolute left-4 top-4 bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-black shadow-lg">
            {discountMatch[0]} OFF
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] uppercase font-black tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
            {product.category || 'BEST SELLER'}
          </span>
        </div>
        <h3 className="mb-4 line-clamp-2 text-base font-bold text-gray-800 leading-snug min-h-[44px]">
          {product.title}
        </h3>
        <div className="mt-auto">
          <div className="flex flex-col text-sm text-gray-400">
            {discountMatch && <span className="line-through mb-0.5">{originalPrice}</span>}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">{finalPrice}</span>
          </div>
        </div>
        <a 
          href={product.partners_url || product.partnersUrl || product.url || product.link || product.product_url || '#'} 
          target="_blank" 
          rel="noopener noreferrer"
          onClick={() => console.log('상품 클릭됨! 이동 주소:', product.partners_url || product.partnersUrl || product.url || product.link || product.product_url)}
          className="mt-6 block w-full rounded-2xl bg-gray-900 py-4 text-center text-sm font-black text-white transition-all hover:bg-red-500 hover:shadow-lg active:scale-95"
        >
          상세 정보 보기
        </a>
      </div>
    </div>
  );
}
