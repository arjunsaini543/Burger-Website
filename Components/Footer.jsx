import "../Css/footer.css";

const Footer = () => {
  return (
    <>
      <footer class="footer">
        <hr />
        <div class="footer-container">
          <div class="footer-column">
            <h3>LOCATION</h3>
            <p>
              5505 Waterford District
              <br />
              Dr, Miami, FL 33126
              <br />
              United States
            </p>
          </div>

          <div class="footer-column">
            <h3>WORKING HOURS</h3>
            <p>
              Mon-Fri: 9:00AM - 10:00PM
              <br />
              Saturday: 10:00AM - 8:30PM
              <br />
              Sunday: 12:00PM - 5:00PM
            </p>
          </div>

          <div class="footer-column">
            <h3>ORDER NOW</h3>
            <p>Quaerat neque purus ipsum</p>
            <p class="order-number">999-888-7777</p>
          </div>

          <div class="footer-column">
            <h3>FOLLOW US</h3>
            <p>Quaerat neque purus ipsum</p>
            <div class="social-icons">
              <i class="fab fa-facebook-f"></i>
              <i class="fab fa-twitter"></i>
              <i class="fab fa-instagram"></i>
              <i class="fab fa-youtube"></i>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
