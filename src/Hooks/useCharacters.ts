import { useEffect, useState } from "react";
import api from "../Services/api";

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

const useCharacters = (page: number) => {
  const [characters, setCharacters] = useState<ICharacter[]>([]);

  const last = page * 12;
  const first = last - 12;

  useEffect(() => {
    api.get("/characters").then((res) => {
      const data = res.data.slice(first, last);
      setCharacters(data);
    });

    ;
  }, [first, last]);

  return characters;
};

export default useCharacters;
