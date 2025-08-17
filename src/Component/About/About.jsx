/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
import "./About.scss";
import { Link } from "react-router-dom";

function About(props) {
  return (
    <div className="about">
      <div className="about__nav">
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

      <h1 className="bg-secondary text-white text-center p-2 mt-2">
        ABOUT Component
      </h1>
      <p className="text-center text-white bg-dark p-2 fs-5">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat nihil
        illum odio voluptate expedita delectus fugit aliquid debitis tempore nam
        recusandae corporis excepturi provident totam explicabo, tempora nostrum
        praesentium soluta.
      </p>

      <div className="text-center bg-danger text-white fs-2 p-2">
        <h1 className="text-warning">With In Page Props</h1>
        <p>Hello {props.name} Aspirants</p>
        <p>Hello {props.name1} Developers</p>
      </div>
    </div>
  );
}

function About1() {
  return <About name="Teks Academy" name1='Full Stack' />;
}

export default About1;
