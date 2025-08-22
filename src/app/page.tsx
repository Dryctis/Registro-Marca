"use client";

import { useEffect, useState } from "react";
import { listBrands, deleteBrand } from "@/lib/api";
import BrandListView from "@/components/brands/BrandListView";
import ClickSpark from "@/components/click-spark";
import GlassPanel from "@/components/GlassPanel";

type BrandId = number | string;

type Brand = {
  id: BrandId;
  brand_name: string;
  owner_name: string;
  status: string;
};

function toNumberId(id: BrandId): number {
  const n = typeof id === "string" ? Number(id) : id;
  if (!Number.isFinite(n)) throw new Error(`ID inválido: ${String(id)}`);
  return n;
}

export default function Home() {
  const [items, setItems] = useState<Brand[]>([]);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(14);        
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function load(nextOffset = 0, q = search, pageSize = limit) {
    setLoading(true);
    try {
      const d = await listBrands({ limit: pageSize, offset: nextOffset, search: q });
      setItems(d.items as Brand[]);
      setTotal(d.total);
      setOffset(d.offset);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(0);
   
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(0, search, limit), 400); 
    return () => clearTimeout(t);
    
  }, [search, limit]);

  const onPrev = () => load(Math.max(0, offset - limit));
  const onNext = () => {
    if (offset + limit < total) load(offset + limit);
  };

  const onDelete = async (id: BrandId) => {
    try {
      await deleteBrand(toNumberId(id));
      await load(offset);
    } catch {
      alert("No se pudo eliminar. Reintenta.");
    }
  };

  return (
    <ClickSpark
      className="block w-full min-h-screen"
      sparkColor="var(--color-primary-300)"
      sparkSize={12}
      sparkRadius={28}
      sparkCount={12}
      duration={480}
      extraScale={1.1}
    >
      <GlassPanel className="mx-auto max-w-6xl p-3 md:p-4 lg:p-5 my-6">
        <BrandListView
          items={items}
          total={total}
          limit={limit}
          offset={offset}
          loading={loading}
          search={search}
          onSearch={setSearch}
          onPrev={onPrev}
          onNext={onNext}
          onDelete={onDelete}
          onChangePageSize={setLimit}
                  />
      </GlassPanel>
    </ClickSpark>
  );
}
