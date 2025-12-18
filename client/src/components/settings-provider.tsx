import React, { createContext, useContext, useState, useEffect } from "react";
import { initialShopSettings, ShopSettings } from "@/lib/data";

const SettingsContext = createContext<ShopSettings>(initialShopSettings);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<ShopSettings>(initialShopSettings);

  // Poll for settings changes (mock real-time update from admin)
  useEffect(() => {
    const loadSettings = () => {
      const saved = localStorage.getItem('kasemi_shop_settings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    };
    
    loadSettings();
    
    // Add event listener for storage events (cross-tab sync)
    window.addEventListener('storage', loadSettings);
    
    // Also poll every few seconds to catch local updates if in same tab but different component
    const interval = setInterval(loadSettings, 2000);
    
    return () => {
      window.removeEventListener('storage', loadSettings);
      clearInterval(interval);
    };
  }, []);

  return (
    <SettingsContext.Provider value={settings}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
