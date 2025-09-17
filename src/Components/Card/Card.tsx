import React from "react";
import {
  CardContainer,
  IconCard,
  ImgCard,
  TextCardInfo,
  TitleCardInfo,
} from "./Style/Card";

type CardProps = {
  title: string;
  text?: string;
  img?: string;
  iconBottom?: string;
  iconUp?: string;
  type: number;
};

const Card = ({ title, text, img, iconUp, iconBottom, type }: CardProps) => {
  if (type === 1) {
    return (
      <CardContainer style={{ width: "450px", height: "200px" }}>
        <IconCard src={iconUp} />
        <TitleCardInfo>{title}</TitleCardInfo>
        <TextCardInfo>{text}</TextCardInfo>
      </CardContainer>
    );
  } else {
    return (
      <CardContainer
        style={{
          width: "230px",
          height: "400px",
          justifyContent: "space-around",
        }}
      >
        <ImgCard src={img} />
        <TitleCardInfo>{title}</TitleCardInfo>
        <IconCard src={iconBottom} />
      </CardContainer>
    );
  }
};

export default Card;
