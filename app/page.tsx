'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [counts, setCounts] = useState({ total_count: 0, today_count: 0 });
  const [search, setSearch] = useState('');

  useEffect(() => {
    const initPage = async () => {
      console.log('--- Page Init Started ---');
      // 방문 기록 삽입
      const { data: insertData, error: insertError } = await supabase.from('visitor_stats').insert([{}]);
      console.log('Visitor Insert Response:', { data: insertData, error: insertError });

      // 통계 뷰 호출
      const { data, error } = await supabase.from('visitor_counts').select('*').single();
      console.log('Visitor Counts Response:', { data, error });
      if (data) setCounts(data);
      if (error) console.error('Error fetching visitor counts:', error);
    };

    initPage();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      console.log('--- Fetching Products ---');
      let query = supabase.from('insert_products').select('*').order('created_at', { ascending: false });
      if (search) query = query.ilike('title', `%${search}%`);
      
      const { data, error, status } = await query;
      console.log('Products Query Result:', { 
        status,
        count: data?.length || 0,
        error: error,
        data_preview: data ? data.slice(0, 1) : null 
      });
      setProducts(data || []);
      if (error) console.error('Error fetching products:', error);
    };

    fetchProducts();
  }, [search]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 md:py-12 bg-white min-h-screen">
      <header className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row border-b border-gray-100 pb-10">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            추천 상품 리스트
          </h1>
          <p className="mt-4 max-w-2xl text-base text-gray-500 font-medium">
            쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 제공받습니다
          </p>
        </div>
        <div className="flex gap-4 sm:gap-6 text-sm font-bold">
          <div className="bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 flex flex-col items-center min-w-[100px]">
            <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">Today</span>
            <b className="text-gray-900 text-xl">{counts.today_count.toLocaleString()}</b>
          </div>
          <div className="bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 flex flex-col items-center min-w-[100px]">
            <span className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total</span>
            <b className="text-gray-900 text-xl">{counts.total_count.toLocaleString()}</b>
          </div>
        </div>
      </header>

      <div className="mb-12 text-center max-w-3xl mx-auto px-4">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="찾으시는 상품을 입력하세요..." 
            className="w-full rounded-2xl border-2 border-gray-100 px-8 py-5 shadow-2xl focus:border-blue-500 focus:outline-none transition-all placeholder:text-gray-300 text-xl bg-gray-50 hover:bg-white"
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-400 font-medium">실시간으로 최적의 가격을 매칭하여 추천해 드립니다</p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="py-32 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <div className="inline-block p-6 rounded-full bg-white shadow-sm mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-400 text-lg font-bold">검색 결과가 없습니다.</p>
          <p className="text-gray-300 text-sm mt-2">다른 검색어로 다시 시도해 보세요.</p>
        </div>
      )}
      
      <footer className="mt-20 border-t border-gray-100 pt-10 text-center">
        <p className="text-sm text-gray-400 leading-relaxed max-w-2xl mx-auto">
          본 페이지는 사용자의 편의를 위해 상품 정보를 큐레이션하여 제공하고 있으며,<br />
          쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 제공받을 수 있습니다.
        </p>
      </footer>
    </main>
  );
}
