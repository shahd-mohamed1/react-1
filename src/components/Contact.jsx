import { useEffect } from "react";
function Contact() {
    useEffect(() => {
  document.title = "Contact"; 
}, []);
  return (
    <section className="contact py-5 text-center">
      <div className="container">
        <h2 className="fw-bold text-uppercase mb-3">Contact Section</h2>

        <div className="line d-flex justify-content-center align-items-center mb-4">
          <div className="line-left bg-dark"></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className="line-right bg-dark"></div>
        </div>

        <form className="w-75 mx-auto text-start">
          <div className="mb-4">
            <input
              type="text"
              className="form-control border-0 border-bottom py-3"
              placeholder="User Name"
            />
          </div>

          <div className="mb-4">
            <input
              type="text"
              className="form-control border-0 border-bottom py-3"
              placeholder="User Age"
            />
          </div>

          <div className="mb-4">
            <input
              type="email"
              className="form-control border-0 border-bottom py-3"
              placeholder="User Email"
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              className="form-control border-0 border-bottom py-3"
              placeholder="User Password"
              rows="3"
            />
          </div>

          <button className="btn btn-success px-4 py-2 mt-3">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;