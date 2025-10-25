import { useEffect } from "react";
export default function About() {
  useEffect(() => {
  document.title = "About";
}, []);

  return (
    <section className="about text-white text-center py-5">
      <div className="container about-container">
        <h2 className="text-uppercase fw-bold mb-3">About Component</h2>
        <div className="divider d-flex align-items-center justify-content-center mb-4">
          <div className="line me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3"></div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
          <div className="col-md-6">
            <p>
              You can create your own custom avatar for the masthead, change the
              icon in the dividers, and add your email address to the contact
              form to make it fully functional!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}