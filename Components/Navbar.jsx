import { useState } from "react";
import Login from "./Login";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setopen] = useState(false);

  return (
    <>
      {open && <Login setopen={setopen} />}
      <nav className="navbar navbar-expand-lg">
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
                <Link className="nav-link" to="/aboutPage">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link " to="/menu">
                  Our Menu
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link " to="/Contact">
                  Contact us
                </Link>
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
