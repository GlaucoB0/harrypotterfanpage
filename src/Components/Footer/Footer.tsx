import React from "react";
import { FooterS, InfoContainer, SocialMedia, TopInfo } from "./Style/Footer";

const Footer = () => {
  return (
    <FooterS>
      <TopInfo>
        <h1>Hogwarts Legends</h1>
        <h1>Feito por <a href="https://linkedin.com/in/glaucombs">{'</GlaucoB0>'}</a></h1>
      </TopInfo>
      <InfoContainer>
        <SocialMedia src="/linkedin.png"/>
        <SocialMedia src="/github.png" />
        <SocialMedia src="/instagram.png" />
      </InfoContainer>
    </FooterS>
  );
};

export default Footer;
