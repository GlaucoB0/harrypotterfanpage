import React from "react";
import { Container } from "./Style/Navbar";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <Container>
      <Link to={"/"}>Home</Link>
      <Link to={"/characters"}>Characters</Link>
      <Link to={"/houses"}>Houses</Link>
      <Link to={"/contact"}>Contact</Link>
    </Container>
  );
};

export default Navbar;
