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
import {useCharacters} from "../../Hooks/useCharacters";
import Pagination from "../../Components/Pagination/Pagination";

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
            window.location.href = "#characters";
          }}
        >
          Explore The Characters
        </Button>
      </ImgMain>

      <ContainerCharacters>
        <p id="characters">Character Page</p>
        <SearchInput disabled placeholder="Search comming soon..." />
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
        <Pagination setPage={setPage} page={page}/>
      </ContainerCharacters>
    </Container>
  );
};

export default Home;
