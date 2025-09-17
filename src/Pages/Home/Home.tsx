import React, { useState } from "react";
import {
  Characters,
  ChartacterCard,
  Container,
  ContainerCharacters,
  ImgCharacter,
  ImgHouse,
  ImgMain,
  InfoCh,
  SearchInput,
  TextCard,
  TitleCard,
} from "./Style/Home";
import Button from "../../Components/Button/Button";
import useCharacters from "../../Hooks/useCharacters";

const Home = () => {
  const [page, setPage] = useState(1);

  const data = useCharacters(page);

  return (
    <Container>
      <ImgMain>
        <TitleCard>Hogwarts Legends</TitleCard>
        <TextCard>
          Discover all characters from the Harry Potter universe.
        </TextCard>
        <Button
          onClick={() => {
            window.location.href = "/characters";
          }}
        >
          Explore The Characters
        </Button>
      </ImgMain>

      <ContainerCharacters>
        <p>Character Page</p>
        <SearchInput placeholder="Search..." />
        <Characters>
          {data ? (
            data.map((ch) => (
              <ChartacterCard>
                <ImgCharacter src={ch.image} alt="" />
                <p>{ch.name}</p>
                <InfoCh>
                  <ImgHouse src={`/${ch.house.toLowerCase()}.png`}/>
                  <p style={{color: "GrayText"}}>{ch.house}</p>
                </InfoCh>
              </ChartacterCard>
            ))
          ) : (
            <div>loading...</div>
          )}
        </Characters>
      </ContainerCharacters>
    </Container>
  );
};

export default Home;
