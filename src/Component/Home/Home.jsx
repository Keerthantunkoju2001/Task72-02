/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
import "./Home.scss"
import { Link } from "react-router-dom"
import React,{useState} from "react";

export default function Home() {
const [count, setCount] = useState(0);
    return (
      <div className="home">
        <div className="home__nav">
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

        <h1 className="bg-primary text-white text-center p-2 mt-2">
          HOME COMPONENT
        </h1>
        <p className="text-center text-white bg-dark p-2 fs-5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae
          porro nostrum omnis est, ipsum deleniti vitae obcaecati temporibus
          repellat voluptates ratione, saepe sapiente, velit eaque facilis
          consequatur rerum eum dignissimos.
        </p>

        <div className="text-center bg-secondary text-white fs-1 p-2">
          <p>Count:{count}</p>
          <button className="btn btn-success text-white fs-4 p-2 m-2" onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button className="btn btn-danger text-white fs-4 p-2 m-2" onClick={() => setCount(count - 1)}>
            Decrement
          </button>
        </div>

z
      </div>
    );
}
