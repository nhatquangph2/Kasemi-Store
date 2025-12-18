import React, { createContext, useContext } from "react";
import { ContactSettings } from "@shared/schema";
import { useContactSettings } from "@/lib/api";

const defaultSettings: ContactSettings = {
  id: 0,
  zaloLink: "",
  zaloPhone: "",
  telegramLink: "",
  updatedAt: new Date()
};

const SettingsContext = createContext<ContactSettings>(defaultSettings);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const { data: settings } = useContactSettings();

  return (
    <SettingsContext.Provider value={settings || defaultSettings}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
