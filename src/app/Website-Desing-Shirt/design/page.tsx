"use client"

import styles from "@/src/styles/design.module.css";
import Image from "next/image";
import Shirt from "@/src/public/เสื้อสีขาว.webp";
import Tshirt from "@/src/public/เสื้อเชิ้ตสีขาว.png";

const DesignPage = () => {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.LeftContainer}>
                    <Image
                        src={Shirt}
                        alt="เสื้อขาว"
                        width={300}
                        height={300}
                        priority
                    />
                    <div className={styles.HeadText}>
                        <h1>เสื้อยืด</h1>
                    </div>
                    <div className={styles.SubText}>
                        <p>เรียบง่าย ใส่สบาย พร้อมเป็นพื้นที่ให้ทุกไอเดีย</p>
                    </div>
                    <div className={styles.Button}>
                        <button>เริ่มออกแบบ ↗</button>
                    </div>
                </div>

                <div className={styles.RightContainer}>
                    <Image
                        src={Tshirt}
                        alt="เสื้อเชิ้ตสีขาว"
                        width={300}
                        height={300}
                        priority
                    />
                    <div className={styles.HeadText}>
                        <h1>เสื้อเชิ้ต</h1>
                    </div>
                    <div className={styles.SubText}>
                        <p>ลุคเนี้ยบที่เป็นคุณ เติมเอกลักษณ์ได้ในทุกรายละเอียด</p>
                    </div>
                    <div className={styles.Button}>
                        <button>เริ่มออกแบบ ↗</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DesignPage;