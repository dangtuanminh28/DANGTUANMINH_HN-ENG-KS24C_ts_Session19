import React, { useMemo } from 'react'

type Cart = {
    id: number,
    name: string,
    price: number,
    quantity: number
}
const cartItems: Cart[] = [
    {
        id: 1,
        name: 'iPhone 15',
        price: 1200,
        quantity: 1
    },
    {
        id: 2,
        name: 'AirPods Pro',
        price: 250,
        quantity: 2
    },
    {
        id: 3,
        name: 'MacBook Air',
        price: 1500,
        quantity: 1
    },
];

const total = useMemo(() => {
    return cartItems.reduce((acc, currentValue) => {
        return acc + currentValue.price * currentValue.quantity
    }, 0);
}, [cartItems]);

export default function Bai1() {
    return (
        <div>
            <p>Danh sách sản phẩm:</p>
            <ul>
                {cartItems.map((item, index) => {
                    return <li key={index}>
                        Tên sản phẩm: {item.name} -
                        Số lượng sản phẩm: {item.quantity} -
                        Giá:{item.price}
                    </li>
                })}
            </ul>
            <p>Tổng: {total}$</p>
        </div>
    )
}