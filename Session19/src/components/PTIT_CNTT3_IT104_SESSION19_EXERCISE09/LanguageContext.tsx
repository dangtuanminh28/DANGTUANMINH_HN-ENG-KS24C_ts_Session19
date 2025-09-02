import React, { createContext, useState, useContext, useMemo, ReactNode } from "react";

type Language = "en" | "vi";

interface LanguageContextType {
    language: Language;
    changeLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>("en");

    const changeLanguage = (lang: Language) => setLanguage(lang);

    const value = useMemo(() => ({ language, changeLanguage }), [language]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage phải được dùng trong LanguageProvider");
    return context;
};
