function Footer() {
  return (
    <>
      <footer className="footer text-center text-white pt-5 " style={{ backgroundColor: "#2c3e50" }}>
  <div className="container">
    <div className="row">
      {/* Location */}
      <div className="col-md-4 mb-4 ">
        <h4 className="text-uppercase fw-bold mb-3">Location</h4>
        <p className="mb-0">2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      {/* Social Media */}
      <div className="col-md-4 mb-4">
        <h4 className="text-uppercase fw-bold mb-3">Around the Web</h4>
        <div className="d-flex justify-content-center gap-3">
          <a href="#" className="social-icon d-flex align-items-center justify-content-center">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" className="social-icon d-flex align-items-center justify-content-center">
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a href="#" className="social-icon d-flex align-items-center justify-content-center">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="#" className="social-icon d-flex align-items-center justify-content-center">
            <i className="fa-solid fa-globe"></i>
          </a>
        </div>
      </div>

      {/* About */}
      <div className="col-md-4 mb-4">
        <h4 className="text-uppercase fw-bold mb-3">About Freelancer</h4>
        <p>
          Freelance is a free to use, MIT licensed Bootstrap theme created by Route.
        </p>
      </div>
    </div>
  </div>

  <div className="py-3 foot" style={{ backgroundColor: "#1a252f" }}>
    <small>Copyright © Your Website 2025</small>
  </div>
</footer>

    </>
  );
}

export default Footer;