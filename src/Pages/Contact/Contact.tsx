import React, { useState } from "react";
import { Container, Form, InContato, InTextarea } from "./Style/Contact";
import Button from "../../Components/Button/Button";
import emailjs from "emailjs-com";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      name === "" ||
      email === "" ||
      telefone === "" ||
      assunto === "" ||
      mensagem === ""
    ) {
      return window.alert("Mensagem não enviada, preencha todos os campos!");
    }

    const templateParams = {
      name,
      email,
      telefone,
      assunto,
      mensagem,
    };

    emailjs
      .send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID!,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID!,
        templateParams,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY!
      )
      .then(
        (response: any) => {
          console.log("SUCCESS!", response.status, response.text);
          alert("Mensagem enviada com sucesso!");
        },
        (err: any) => {
          console.log("FAILED...", err);
          alert("Erro ao enviar mensagem. Tente novamente.");
        }
      );
  };
  return (
    <Container>
      <h1>Contate-me</h1>
      <Form onSubmit={sendEmail}>
        <InContato
          onChange={(e) => {
            setName(e.target.value);
          }}
          placeholder="Nome completo"
          style={{ gridArea: "nome" }}
        />
        <InContato
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          placeholder="Email"
          style={{ gridArea: "email" }}
        />
        <InContato
          placeholder="Número de telefone"
          onChange={(e) => {
            setTelefone(e.target.value);
          }}
          style={{ gridArea: "telefone" }}
        />
        <InContato
          onChange={(e) => {
            setAssunto(e.target.value);
          }}
          placeholder="Assunto"
          style={{ gridArea: "assunto" }}
        />
        <InTextarea
          onChange={(e) => {
            setMensagem(e.target.value);
          }}
          placeholder="Sua mensagem"
          style={{ resize: "none", gridArea: "mensagem", height: "250px" }}
        />
        <Button type="submit">Submit</Button>
      </Form>
    </Container>
  );
};

export default Contact;
