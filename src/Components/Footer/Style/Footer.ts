import styled from "styled-components";

export const FooterS = styled.footer`
  display: flex;
  flex-direction: column;
  margin-top: 40px;
  padding: 40px;
  border-top: #dab203cb 3px solid;
  background-color: white;
`;

export const TopInfo = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
`

export const InfoContainer = styled.div`
  border-top: #dab203cb 3px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  gap: 10px;
`;

export const SocialMedia = styled.img`
  width: 40px;
  height: 40px;
  background-color: black;
  padding: 5px;
  border-radius: 8px;
  cursor: pointer;
  &:hover{
    background-color: #490000ff;
  }
`;
