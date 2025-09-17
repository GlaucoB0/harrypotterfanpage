import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 40px;
`;

export const ImgMain = styled.div`
  display: flex;
  flex-direction: column;
  background-image: url(/hp-card.png);
  height: 500px;
  width: 600px;
  border-radius: 20px;
  background-repeat: no-repeat;
  align-items: center;
  justify-content: end;
  gap: 15px;
`;

export const TitleCard = styled.h1`
  color: white;
`;

export const TextCard = styled.p`
  color: white;
`;

export const ContainerInfos = styled.div`
  display: flex;
  gap: 15px;
`