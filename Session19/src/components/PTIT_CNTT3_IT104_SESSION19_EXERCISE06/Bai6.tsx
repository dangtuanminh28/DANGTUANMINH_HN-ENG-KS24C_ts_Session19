import React, { useEffect, useState } from "react";

export default function Bai6() {
    const [key, setKey] = useState("");

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setKey(e.key.toUpperCase());
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            console.log("clearUp function");
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div>
            <h2>Phím bạn vừa nhấn:</h2>
            <h1>{key ? key : "[]"}</h1>
        </div>
    );
}