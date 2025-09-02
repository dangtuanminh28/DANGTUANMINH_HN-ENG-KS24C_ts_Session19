import React, { useState } from 'react'

export default function Bai5() {
    const quotes: string[] = [
        "Học, học nữa, học mãi.",
        "Thất bại là mẹ thành công.",
        "Không gì là không thể.",
        "Kiến tha lâu đầy tổ.",
        "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
    ]
    const [quote, setQuoto] = useState(quotes[0]);
    const getQuote = () => {
        const index = Math.floor(Math.random() * quotes.length);
        setQuoto(quotes[index])
    }

    return (
        <div>
            <h3>Câu nói truyền cảm hứng hôm nay:</h3>
            <p>"{quote}"</p>
            <button onClick={getQuote}>Lấy câu nói mới</button>
        </div>
    )
}