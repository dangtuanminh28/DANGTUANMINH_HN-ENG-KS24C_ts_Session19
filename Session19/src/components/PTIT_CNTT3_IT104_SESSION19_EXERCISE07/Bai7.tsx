  import React, { useRef } from "react";
  import "./style.css";

  export default function Bai7() {
    const sectionRef = useRef<HTMLElement | null>(null);

    const handleScroll = () => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
      <div className="page">
        <div className="header">
          <h1 className="title"> Cuộn tới nội dung</h1>
          <button onClick={handleScroll} className="btn-scroll">Đi tới phần nội dung</button>
        </div>

        <div className="fake-content">
          Đây là nội dung giả lập để tạo khoảng cách cho trang…
          <br />
          <br />
          <br />
          Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.
          <br />
          <br />
          <br />
          Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.
        </div>

        <section ref={sectionRef} className="target-section"><h2>Phần nội dung mục tiêu</h2></section>
      </div>
    );
  }