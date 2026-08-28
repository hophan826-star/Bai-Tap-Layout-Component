import React from "react";

export default function Item() {
  return (
    <div className="col-lg-3 col-xxl-3 mb-5">
      <div className="card bg-light border-0 h-100 text-center">
        {/* Khung ảnh xám đại diện 500x325 */}
        <div
          className="bg-secondary text-white d-flex align-items-center justify-content-center"
          style={{ height: "200px" }}
        >
          500 x 325
        </div>
        <div className="card-body p-4 p-pt-0">
          <h2 className="fs-4 fw-bold">Card title</h2>
          <p className="mb-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
            esse necessitatibus neque.
          </p>
        </div>
        <div className="card-footer p-4 pt-0 bg-transparent border-top-0">
          <a className="btn btn-primary" href="#!">
            Find Out More!
          </a>
        </div>
      </div>
    </div>
  );
}
