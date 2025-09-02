import { useEffect, useReducer, useState } from "react";

type State = {
    status: "idle" | "loading" | "success" | "error";
    error: string;
};

type Action =
    | { type: "LOGIN" }
    | { type: "SUCCESS" }
    | { type: "ERROR"; error: string }
    | { type: "RESET" };

const initialState: State = {
    status: "idle",
    error: "",
};

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "LOGIN":
            return { status: "loading", error: "" };
        case "SUCCESS":
            return { status: "success", error: "" };
        case "ERROR":
            return { status: "error", error: action.error || "Đăng nhập thất bại" };
        case "RESET":
            return initialState;
        default:
            return state;
    }
};

export default function Bai8() {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN" });

        setTimeout(() => {
            if (username === "admin" && password === "123456") {
                dispatch({ type: "SUCCESS" });
            } else {
                dispatch({ type: "ERROR", error: "Sai tên hoặc mật khẩu!" });
            }
        }, 1500);
    };

    useEffect(() => {
        if (state.status === "success") {
            setTimeout(() => {
                dispatch({ type: "RESET" });
                setUserName("");
                setPassword("");
            }, 2000);
        }
    }, [state.status]);

    return (
        <form onSubmit={handleSubmit}>
            <h2>Đăng nhập</h2>

            <div>
                <label>Tên người dùng</label>
                <br />
                <input placeholder="Nhập tên..." value={username} onChange={(e) => setUserName(e.target.value)} disabled={state.status === "loading"} />
            </div>
            <br />
            <div>
                <label>Mật khẩu</label>
                <br />
                <input type="password" placeholder="Nhập mật khẩu..." value={password} onChange={(e) => setPassword(e.target.value)} disabled={state.status === "loading"} />
            </div>
            <br />
            <button type="submit" disabled={state.status === "loading"}>Đăng nhập</button>

            <div>
                {state.status === "loading" && <p>Đang đăng nhập...</p>}
                {state.status === "error" && <p>{state.error}</p>}
                {state.status === "success" && <p>Đăng nhập thành công!</p>}
            </div>
        </form>
    );
}