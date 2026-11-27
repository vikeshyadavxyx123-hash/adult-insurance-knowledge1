import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AdFormat,
  AdsterraConfig,
  DEFAULT_ADSTERRA_CONFIG,
} from '../config/adsterraConfig';

export interface RegisteredAdSlot {
  slotId: string;
  format: AdFormat;
  label: string;
  placement: string;
}

interface AdCounterContextValue {
  slots: RegisteredAdSlot[];
  totalSlots: number;
  countsByFormat: Record<string, number>;
  registerSlot: (slot: RegisteredAdSlot) => void;
  unregisterSlot: (slotId: string) => void;
  config: AdsterraConfig;
  updateConfig: (next: AdsterraConfig) => void;
  resetConfig: () => void;
  isModalOpen: boolean;
  selectedSlotForModal: string | null;
  openConfigModal: (slotId?: string) => void;
  closeConfigModal: () => void;
}

const STORAGE_KEY = 'clearpolicy_adsterra_config_v1';

const AdCounterContext = createContext<AdCounterContextValue | null>(null);

export function AdCounterProvider({ children }: { children: React.ReactNode }) {
  const [slotMap, setSlotMap] = useState<Map<string, RegisteredAdSlot>>(() => new Map());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlotForModal, setSelectedSlotForModal] = useState<string | null>(null);

  const [config, setConfig] = useState<AdsterraConfig>(() => {
    if (typeof window === 'undefined') return DEFAULT_ADSTERRA_CONFIG;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_ADSTERRA_CONFIG;
      return {
        ...DEFAULT_ADSTERRA_CONFIG,
        ...JSON.parse(saved),
        zoneKeys: {
          ...DEFAULT_ADSTERRA_CONFIG.zoneKeys,
          ...(JSON.parse(saved).zoneKeys || {}),
        },
      };
    } catch {
      return DEFAULT_ADSTERRA_CONFIG;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const registerSlot = useCallback((slot: RegisteredAdSlot) => {
    setSlotMap((prev) => {
      const existing = prev.get(slot.slotId);
      if (
        existing &&
        existing.format === slot.format &&
        existing.label === slot.label &&
        existing.placement === slot.placement
      ) {
        return prev;
      }
      const next = new Map(prev);
      next.set(slot.slotId, slot);
      return next;
    });
  }, []);

  const unregisterSlot = useCallback((slotId: string) => {
    setSlotMap((prev) => {
      if (!prev.has(slotId)) return prev;
      const next = new Map(prev);
      next.delete(slotId);
      return next;
    });
  }, []);

  const updateConfig = useCallback((next: AdsterraConfig) => {
    setConfig(next);
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_ADSTERRA_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const openConfigModal = useCallback((slotId?: string) => {
    setSelectedSlotForModal(slotId ?? null);
    setIsModalOpen(true);
  }, []);

  const closeConfigModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedSlotForModal(null);
  }, []);

  const slots = useMemo(() => Array.from(slotMap.values()), [slotMap]);

  const countsByFormat = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of slots) {
      counts[s.format] = (counts[s.format] || 0) + 1;
    }
    return counts;
  }, [slots]);

  return (
    <AdCounterContext.Provider
      value={{
        slots,
        totalSlots: slots.length,
        countsByFormat,
        registerSlot,
        unregisterSlot,
        config,
        updateConfig,
        resetConfig,
        isModalOpen,
        selectedSlotForModal,
        openConfigModal,
        closeConfigModal,
      }}
    >
      {children}
    </AdCounterContext.Provider>
  );
}

export function useAdCounter(): AdCounterContextValue {
  const ctx = useContext(AdCounterContext);
  if (!ctx) {
    throw new Error('useAdCounter must be used inside AdCounterProvider');
  }
  return ctx;
}
