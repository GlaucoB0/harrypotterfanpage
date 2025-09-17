import React from "react";
import {
  Container,
  ContainerInfos,
  ImgMain,
  TextCard,
  TitleCard,
} from "./Style/Home";
import iconHarry from "../../images/icons/icon-harry.png";
import housesIcon from "../../images/houses/allHouses.png";
import Button from "../../Components/Button/Button";
import Card from "../../Components/Card/Card";

const Home = () => {
  return (
    <Container>
      <ImgMain>
        <TitleCard>WELCOME, WIZARD!</TitleCard>
        <TitleCard>HARRY POTTER</TitleCard>
        <TextCard>Explore the world of Harry Potter</TextCard>
        <Button
          onClick={() => {
            window.location.href = "/characters";
          }}
        >
          View All Characters
        </Button>
      </ImgMain>

      <ContainerInfos>
        <Card
          type={1}
          iconUp={iconHarry}
          title="Discover Heroes & Villains"
          text="Uncover the stories, traits, and house affications of your favorite
            witches."
        />
        <Card
          type={1}
          iconUp={housesIcon}
          title="Discover Heroes & Villains"
          text="Learn about the houses of Hogwarts: Gryffindor, Hufflepuff,
            Ravenclaw, and Slytherin."
        />
      </ContainerInfos>
    </Container>
  );
};

export default Home;
