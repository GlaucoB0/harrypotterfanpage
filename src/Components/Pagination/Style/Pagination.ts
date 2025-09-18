import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  gap: 10px;
  width: 350px;
  height: 30px;
  padding: 5px;
  border-radius: 26px;
  justify-content: space-between;
  background-color: #3d0000ff;
  align-items: center;
`;

export const Previous = styled.button`
  background-color: white;
  color: gray;
  border-radius: 20px;
  border: none;
  font-weight: bold;
  height: 100%;
  padding: 0px 15px;
  cursor: pointer;
`;
export const Next = styled.button`
  background-color: #ca4949ff;
  color: white;
  border-radius: 20px;
  border: none;
  font-weight: bold;
  height: 100%;
  padding: 0px 15px;
  cursor: pointer;
`;

export const PageBtn = styled.button`
  background-color: white;
  border-radius: 100%;
  height: 100%;
  color: gray;
  font-weight: bold;
  width: 30px;
  border: none;
  cursor: pointer;
`