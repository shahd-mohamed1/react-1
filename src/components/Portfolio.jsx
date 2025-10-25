import cabin from "../assets/images/poert1.png";
import cake from "../assets/images/port2.png";
import circus from "../assets/images/port3.png";



import { useState } from "react";
import { useEffect } from "react";
export default function Portfolio() {
  useEffect(() => {
  document.title = "Portfolio";
}, []);

  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
  cabin,
  cake,
  circus,
  cabin,
  cake,
  circus,
];

  return (
    <section className="portfolio text-center py-5">
      <div className="container">
        <h2 className="text-uppercase fw-bold mb-3">Portfolio Component</h2>
        <div className="divider d-flex align-items-center justify-content-center mb-4">
          <div className="line me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3"></div>
        </div>

        <div className="row g-4">
          {images.map((img, index) => (
            <div key={index} className="col-md-4">
              <div
                className="portfolio-item position-relative"
                onClick={() => setSelectedImage(img)}
              >
                <img src={img} className="w-100 rounded-3" alt="portfolio" />
                <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                  <i className="fa-solid fa-plus fa-3x text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ====== Modal ====== */}
        {selectedImage && (
          <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
            <div className="modal-content">
              <img src={selectedImage} alt="enlarged" />
               
            </div>
          </div>
        )}
      </div>
    </section>
  );
}