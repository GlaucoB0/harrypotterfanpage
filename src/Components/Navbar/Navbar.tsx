import React from "react";
import { Container } from "./Style/Navbar";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <Container>
      <Link style={{ textDecoration: "none", color: "white" }} to={"/"}>
        Home
      </Link>
      <Link
        style={{ textDecoration: "none", color: "white" }}
        to={"/characters"}
      >
        Characters
      </Link>
      <Link style={{ textDecoration: "none", color: "white" }} to={"/houses"}>
        Houses
      </Link>
      <Link style={{ textDecoration: "none", color: "white" }} to={"/contact"}>
        Contact
      </Link>
    </Container>
  );
};

export default Navbar;
