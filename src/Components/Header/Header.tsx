import React from "react";
import logo from "../../images/icons/harry-potter-icon.png";
import { Container, ContainerLogo, Img, Title } from "./Style/Header";
import Navbar from "../Navbar/Navbar";

const Header = () => {
  return (
    <Container>
      <ContainerLogo>
        <Img src={logo} />
        <Title>HOGWARTS LEGENDS</Title>
      </ContainerLogo>
      <Navbar/>
    </Container>
  );
};

export default Header;
