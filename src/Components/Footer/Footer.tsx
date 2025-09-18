import React from "react";
import { FooterS, InfoContainer, SocialMedia, TopInfo } from "./Style/Footer";

const Footer = () => {
  return (
    <FooterS>
      <TopInfo>
        <h1>Hogwarts Legends</h1>
        <h1>
          Feito por{" "}
          <a href="https://linkedin.com/in/glaucombs">{"</GlaucoB0>"}</a>
        </h1>
      </TopInfo>
      <InfoContainer>
        <SocialMedia
          src="/linkedin.png"
          onClick={() => {
            window.location.href = "https://linkedin.com/in/glaucombs";
          }}
        />
        <SocialMedia
          src="/github.png"
          onClick={() => {
            window.location.href = "https://github.com/GlaucoB0";
          }}
        />
        <SocialMedia
          src="/instagram.png"
          onClick={() => {
            window.location.href = "https://instagram.com/_glauco___";
          }}
        />
      </InfoContainer>
    </FooterS>
  );
};

export default Footer;
