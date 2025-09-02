import React, { useState, useEffect } from 'react';

export default function Bai4() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [nameError, setNameError] = useState<string>("");
    const [emailError, setEmailError] = useState<string>("");
    const changeName = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value)
        if (e.target.value === "") {
            setNameError("Trường này là bắt buộc")
            return;
        }
    }
    const changeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value)
        if (!email.includes('@') && email.endsWith(".com")) {
            setEmailError("Email không hợp lệ")
            return;
        }
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (nameError == '' && emailError == '') {
            alert("Gửi thành công!");
        }
    }
    return (
        <div>
            <h2>Đăng ký thông tin</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" placeholder="Nhập họ tên..." value={name} onChange={changeName} />
                    {nameError}
                </div>

                <div>
                    <input type="text" placeholder="example@gmail.com" value={email} onChange={changeEmail} />
                    {emailError}
                </div>

                <button disabled={nameError == '' && emailError == ''}>Gửi</button>
            </form>
        </div>
    );
};