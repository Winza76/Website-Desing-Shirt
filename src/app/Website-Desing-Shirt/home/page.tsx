"use client";

import { useState } from "react";
import styles from "@/src/styles/home.module.css";
import Image from "next/image";
import Shirt from "@/src/public/เสื้อสีขาว.webp";

const colors = ["#ffffff", "#1f1d3a", "#9ccbdc", "#a3b59a"];

const HomePage = () => {
  console.log(styles);
  const [selected, setSelected] = useState(0);

  return (
    <div className={styles.container}>
      <div className={styles.Famecontainerleft}>
        <div className={styles.HeadText}>
          <h1>เสื้อที่ใช่เริ่มจากไอเดียคุณ</h1>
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
          <p>โทร 08 888 8888</p>
        </div>
      </div>

      <div className={styles.Famecontainerright}>
        <div className={styles.Image}>
          <button
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() =>
              setSelected((selected - 1 + colors.length) % colors.length)
            }
            aria-label="ก่อนหน้า"
          >
            ‹
          </button>

          <Image
            src={Shirt}
            alt="เสื้อขาว"
            width={500}
            height={500}
            priority
            style={{ width: "100%", height: "auto" }}
          />

          <button
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => setSelected((selected + 1) % colors.length)}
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
            {colors.map((c, i) => (
              <button
                key={c}
                className={i === selected ? styles.active : ""}
                style={{
                  background: c,
                  border: c === "#ffffff" ? "2px solid #ccc" : undefined,
                }}
                onClick={() => setSelected(i)}
                aria-label={`สี ${c}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;