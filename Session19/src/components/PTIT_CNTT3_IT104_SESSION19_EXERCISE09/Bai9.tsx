import React from "react";
import { LanguageProvider, useLanguage } from "./LanguageContext";

function Content() {
    const { language } = useLanguage();

    return (
        <h2>
            {language === "en" ? "Hello, how are you?" : "Xin chào, bạn khỏe không?"}
        </h2>
    );
}

function Selector() {
    const { language, changeLanguage } = useLanguage();

    return (
        <select value={language} onChange={(e) => changeLanguage(e.target.value as "en" | "vi")}>
            <option value="en">English</option>
            <option value="vi">Tiếng Việt</option>
        </select>
    );
}

export default function Bai9() {
    return (
        <LanguageProvider>
            <div style={{ padding: "20px" }}>
                <Selector />
                <Content />
            </div>
        </LanguageProvider>
    );
}
