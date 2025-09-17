import React, { use, useEffect, useState } from "react";
import { Container } from "./Style/Characters";
import Card from "../../Components/Card/Card";
import useCharacters from "../../Hooks/useCharacters";

interface ICharacter {
  actor: string;
  alive: boolean;
  alternate_actors?: [];
  alternate_names?: [];
  ancestry: string;
  dateOfBirth: string;
  eyeColour: string;
  gender: string;
  hairColour: string;
  hogwartsStaff: boolean;
  hogwartsStudent: boolean;
  house: string;
  id: string;
  image: string;
  name: string;
  patronus: string;
  species: string;
  wand: object;
  wizard: boolean;
  yearOfBirth: number;
}

const Characters = () => {
  const [page, setPage] = useState(1);

  const data = useCharacters(page);

  return (
    <Container>
      {data.map((e: any) => (
        <Card
          type={2}
          title={e.name}
          img={e.image}
          iconBottom={"/" + e.house.toLowerCase() + ".png"}
        />
      ))}
      <div style={{ display: "flex", justifyContent: "end" }}>
        <button
          onClick={() => {
            page !== 1 ? setPage(page - 1) : setPage(1);
          }}
          style={{ width: "50px" }}
        >
          {"<"}
        </button>
        <button
          onClick={() => {
            setPage(page + 1);
          }}
          style={{ width: "50px" }}
        >
          {">"}
        </button>
      </div>
    </Container>
  );
};

export default Characters;
