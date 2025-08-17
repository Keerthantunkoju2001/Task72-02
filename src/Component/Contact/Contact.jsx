/* eslint-disable jsx-a11y/anchor-is-valid */
import "./Contact.scss";
import { Link } from "react-router-dom";

function Contact(props) {
  return (
    <div className="contact">
      <div className="contact__nav">
        <ul>
          <li>
            <a href="">
              <Link to="/">Home</Link>
            </a>
          </li>
          <li>
            <a href="">
              <Link to="/about">About</Link>
            </a>
          </li>
          <li>
            <a href="">
              <Link to="/contact">Contact</Link>
            </a>
          </li>
          <li>
            <a href="">
              <Link to="/services">Services</Link>
            </a>
          </li>
          <li>
            <a href="">
              <Link to="/blog">Blog</Link>
            </a>
          </li>
        </ul>
      </div>

      <h1 className="bg-success text-white text-center p-2 mt-2">
        CONTACT Component
      </h1>
      <p className="text-center text-white bg-dark p-2 fs-5">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat nihil
        illum odio voluptate expedita delectus fugit aliquid debitis tempore nam
        recusandae corporis excepturi provident totam explicabo, tempora nostrum
        praesentium soluta.
      </p>
    </div>
  );
}

export default Contact;
