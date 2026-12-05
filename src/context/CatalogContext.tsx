import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { SECTORS, type Sector } from '../data/catalog';

export interface BannerState {
  headline: string;
  supportingText: string;
  announcement: string;
}

const DEFAULT_BANNER: BannerState = {
  headline: 'INTEGRATED MANUFACTURING & SUPPLY SOLUTIONS',
  supportingText: 'Delivering Quality Products, Reliable Supply and Complete Project Solutions Since 1987.',
  announcement: 'ISO 9001:2015 Certified · GeM Registered Supplier (Brand: TEXON) · Serving Institutions Since 1987',
};

interface CatalogContextValue {
  sectors: Sector[];
  banner: BannerState;
  loading: boolean;
  refreshCatalog: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue>({
  sectors: SECTORS,
  banner: DEFAULT_BANNER,
  loading: false,
  refreshCatalog: async () => {},
});

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [sectors, setSectors] = useState<Sector[]>(SECTORS);
  const [banner, setBanner] = useState<BannerState>(DEFAULT_BANNER);
  const [loading, setLoading] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/catalog');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.sectors) && data.sectors.length > 0) {
          setSectors(data.sectors);
        }
        if (data.banner) {
          setBanner(data.banner);
        }
      }
    } catch {
      // Keep canonical local catalog if API is momentarily unavailable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  return (
    <CatalogContext.Provider value={{ sectors, banner, loading, refreshCatalog }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  return useContext(CatalogContext);
}
