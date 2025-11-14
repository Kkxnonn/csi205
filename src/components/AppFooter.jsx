import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function AppFooter() {
  return (
    <footer>
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6 text-center mb-2 mb-md-0">
            <h5 className="mb-1 fw-bold">คณะเทคโนโลยีสารสนเทศ </h5>
            <h5 className="mb-1 fw-bold">สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟแวร์</h5>
            <p className="mb-0 fs-6 opacity-75">
              มหาวิทยาลัยศรีปทุม
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}