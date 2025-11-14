import React from "react";
import my from "../assets/my.png";

export default function Home() {
  return (
    <div className="container py-5 bg-light shadow">
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-4">
        
        <div className="text-center text-md-start bg">
          <h2 className="fw-bold mb-3 text-primary">คณะเทคโนโลยีสารสนเทศ</h2>
          <p className="fs-5 mb-1">สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์</p>
          <p className="fs-4 mt-3">67150301 น.ส.สุพิชญาณ์ ชื่นชม</p>
          <p>งานอดิเรก: อ่านหนังสือ ทำงานพาร์ทไทม์</p>
          <p>สิ่งที่ชอบ: เล่นเกม นอน ฟังเพลง</p>
          <p>สิ่งที่ไม่ชอบ: นอนน้อย</p>
        </div>

        <div>
          <img
            src={my}
            alt="Profile"
            className="rounded-circle shadow"
            style={{ width: "220px", height: "220px", objectFit: "cover" }}
          />
        </div>

      </div>
    </div>
  );
}
