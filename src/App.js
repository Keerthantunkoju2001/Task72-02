/* eslint-disable no-unused-vars */
import React from 'react'
import reactDom from 'react-dom'
import 'react-router-dom'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Component/Home/Home"
import About from "./Component/About/About"
import Contact from "./Component/Contact/Contact"
import Services from "./Component/Services/Services"
import Blog from "./Component/Blog/Blog"
export default function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            <Route>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/blog" element={<Blog />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
