import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 40px;
`;

export const ImgMain = styled.div`
  display: flex;
  flex-direction: column;
  background-image: url(/hog.jpg);
  height: 500px;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 15px;
  border-bottom: 2px solid #dab203cb;
`;

export const TitleCard = styled.h1`
  font-size: 56px;
  color: white;
`;

export const TextCard = styled.p`
  color: white;
`;

export const ContainerCharacters = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px 20vw;
  gap: 15px;
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 30px;
  border-radius: 8px;
  padding-left: 5px;
`

export const Characters = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-row-gap:40px;
`

export const ChartacterCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 170px;
  padding: 10px;
  border-radius: 12px;
  gap: 10px;
  &:hover{
    background-color: #d3d3d3ff;
    cursor: pointer;
    box-shadow: 5px 5px 5px #8b8b8bff;
  }
`

export const ImgCharacter = styled.img`
  border-radius: 100%;
  width: 100px;
  height: 100px;
  border: 1px solid #dab203cb;
`

export const InfoCh = styled.div`
  display: flex;
  gap: 10px;
`

export const ImgHouse = styled.img`
  width: 20px;
  height: 20px;
`