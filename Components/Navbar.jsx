import { useEffect, useState } from "react";
import Login from "./Login";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [sticky, setsticky] = useState(false);
  const [open, setopen] = useState(false);
  useEffect(() => {
    const handlescroll = () => {
      setsticky(window.scrollY > 300);
    };
    window.addEventListener("scroll", handlescroll);
    return () => {
      window.removeEventListener("scroll", handlescroll);
    };
  });
  return (
    <>
      {open && <Login setopen={setopen} />}
      <nav
        className={`navbar navbar-expand-lg ${
          sticky ? "bg-white text-black" : "bg-transparent text-black"
        }`}
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/home">
            <img className="nav-img" src="./Public/logo/logo.png" alt="" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <Link to="/Home" className="nav-link">
                Home
              </Link>

              <li className="nav-item">
                <a className="nav-link " aria-current="page" href="#">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-current="page" href="#">
                  Our Menu
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-current="page" href="#">
                  Shop
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact
                </a>
              </li>
              <div className="nav-link ">
                <Link to="/cart">
                  <h4>🛒</h4>
                </Link>
              </div>
            </ul>
            <button className="hero-btn" onClick={() => setopen(true)}>
              sign in
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
