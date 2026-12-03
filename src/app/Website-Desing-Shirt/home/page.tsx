"use client";

import { useState } from "react";
import styles from "@/src/styles/home.module.css";
import Image from "next/image";
import Shirt from "@/src/public/เสื้อสีขาว.webp";
import shirt2 from "@/src/public/เสื้อสีดำ.png";
import shirt3 from "@/src/public/เสื้อสีฟ้า.png";
import shirt4 from "@/src/public/เสื้อสีชมพู.png";

// จับคู่สี ชื่อ และรูปเสื้อไว้ด้วยกัน
const shirts = [
  { color: "#ffffff", name: "เสื้อขาว", src: Shirt },
  { color: "#1f1d3a", name: "เสื้อดำ", src: shirt2 },
  { color: "#9ccbdc", name: "เสื้อฟ้า", src: shirt3 },
  { color: "#f97dd0", name: "เสื้อชมพู", src: shirt4 },
];

const HomePage = () => {
  const [selected, setSelected] = useState(0);
  const current = shirts[selected];

  return (
    <div className={styles.container}>
      <div className={styles.Famecontainerleft}>
        <div className={styles.HeadText}>
          <h1>
            เสื้อที่ใช่
            <br />
            เริ่มจากไอเดียคุณ
          </h1>
        </div>

        <div className={styles.SubText1}>
          <p>
            เปลี่ยนไอเดียให้เป็นเสื้อตัวโปรด เลือกสี ใส่ลาย เติมความเป็นคุณ
            แล้วสร้างสไตล์ที่ไม่ซ้ำใคร จากไอเดีย สู่เสื้อตัวโปรด
            ไม่ต้องเป็นนักออกแบบ ก็สร้างเสื้อในแบบคุณได้
          </p>
        </div>

        <div className={styles.Famebutton}>
          <div className={styles.buttoncrate}>
            <button>เริ่มออกแบบเสื้อ ↗</button>
          </div>
          <div className={styles.buttonshit}>
            <button>ดูแบบเสื้อ</button>
          </div>
        </div>

        <div className={styles.SubText2}>
          <p>ออกแบบได้เอง / เห็นภาพก่อนสั่งผลิต</p>
          <p>โทร 093-5060464</p>
        </div>
      </div>

      <div className={styles.Famecontainerright}>
        <div className={styles.Image}>
          <button
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() =>
              setSelected((selected - 1 + shirts.length) % shirts.length)
            }
            aria-label="ก่อนหน้า"
          >
            ‹
          </button>

          <Image
            src={current.src}
            alt={current.name}
            width={500}
            height={500}
            priority
          />

          <button
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => setSelected((selected + 1) % shirts.length)}
            aria-label="ถัดไป"
          >
            ›
          </button>
        </div>

        <div className={styles.Famecolor}>
          <div className={styles.Shirttext}>
            <p>สีเสื้อ</p>
          </div>

          <div className={styles.Colors}>
            {shirts.map((s, i) => (
              <button
                key={s.color}
                className={i === selected ? styles.active : ""}
                style={{
                  background: s.color,
                  border: s.color === "#ffffff" ? "2px solid #ccc" : undefined,
                }}
                onClick={() => setSelected(i)}
                aria-label={`สี${s.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;