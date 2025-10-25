import avatar from "../assets/avataaars.svg";
import { useEffect } from "react";



function Home() {
  useEffect(() => {
  document.title = "Home"; 
}, []);
  return (
    <section className="home d-flex flex-column justify-content-center align-items-center text-white text-center">
      <div>
        <img
          src={avatar}
          alt="Avatar"
          className="mb-4 home-img"
        />
        <h1 className="fw-bold text-uppercase mb-3">Start Framework</h1>

        <div className="star-line d-flex align-items-center justify-content-center mb-3">
          <div className="line"></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className="line"></div>
        </div>

        <p className="fs-4">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  );
}

export default Home;