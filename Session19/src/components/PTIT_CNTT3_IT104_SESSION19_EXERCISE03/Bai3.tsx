import React, { useState, useRef } from 'react'

export default function Bai3() {
    const [value, setValue] = useState("");
    const count = useRef(0);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        count.current += 1;
        setValue(e.target.value);
    }
    
    return (
        <div>
            <h2>Component Render Counter</h2>
            <input placeholder='Nhập' value={value} onChange={handleChange} />
            <br />
            <p>Component đã render: {count.current} lần</p>
        </div>
    )
}