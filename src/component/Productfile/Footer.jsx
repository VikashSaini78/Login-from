import React from "react";
import { CiFacebook } from "react-icons/ci";
import { FaGoogle } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <div className="footer_logo">
                <img src="./media/Kotsuwa.jpg" alt="" />
                <p>Manufacturer and exporter of all products.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="Catalog_div">
                <h6>Catalog</h6>
                <p> Sharts</p>
                <p>Canvas </p>
                <p> Organic Bags</p>
                <p> Denim </p>
                <p> Pouches Collection</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="Catalog_div">
                <h6>Profile</h6>
                <p>Presentation</p>
                <p> Video</p>
                <p> Brochure</p>
                <p> Sitemap</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="Catalog_div">
                <h6>Contact Info</h6>
                <p>Vikash saini(President)</p>
                <p>
                  {" "}
                  Banskhoh Banna ki Dhani
                  <br />
                  &nbsp;Tehsil Bassi, Jaipur <br />
                  &nbsp;Raj. ,303305
                </p>
                <p> +91-7878599144</p>
                <p>
                  <Link className="footer_link">vikashbanskhoh@gmail.com</Link>{" "}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer_icons-div">
          <div className="container">
            <div className="footer_cncolom">
              <div className="socal_media-icons">
                <i>
                  <CiFacebook />
                </i>
                <i>
                  <FaGoogle />
                </i>
                <i>
                  <FaLinkedin />
                </i>
                <i>
                  <CiTwitter />
                </i>
              </div>
              <p>©2025, WEBSITE DESIGN & DEVELOPED BY : VICKY JAITPURIYA</p>
              <div>
                <img src="./media/payment.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
