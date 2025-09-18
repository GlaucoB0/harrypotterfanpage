import styled from "styled-components";

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

export const Form = styled.form`
  display: grid;
  grid-gap: 10px;
  grid-template-columns: 230px 230px;
  grid-template-areas:
    "nome email"
    "telefone assunto"
    "mensagem mensagem";
`;

export const InContato = styled.input`
  border: 2px solid #530000ff;
  height: 40px;
  border-radius: 8px;
  padding-left: 5px;
`
export const InTextarea = styled.textarea`
  border: 2px solid #530000ff;
  border-radius: 8px;
  padding: 5px;
`