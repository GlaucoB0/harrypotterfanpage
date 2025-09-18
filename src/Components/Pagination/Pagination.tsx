import React from "react";
import { Container, Next, PageBtn, Previous } from "./Style/Pagination";

const Pagination = ({ page, setPage }: any) => {
  if (page === 1) {
    return (
      <Container>
        <Previous disabled>{"Previous"}</Previous>
        <PageBtn style={{ backgroundColor: "#ca4949ff", color: "white" }}>
          {page}
        </PageBtn>
        <PageBtn
          onClick={() => {
            setPage(page + 1);
          }}
        >
          {page+1}
        </PageBtn>
        <PageBtn
          onClick={() => {
            setPage(page + 2);
          }}
        >
          {page + 2}
        </PageBtn>
        <Next
          onClick={() => {
            setPage(page + 1);
          }}
        >
          {"Next"}
        </Next>
      </Container>
    );
  }
  return (
    <Container>
      <Previous
        onClick={() => {
          setPage(page - 1);
        }}
      >
        {"Previous"}
      </Previous>
      <PageBtn
        onClick={() => {
          setPage(page - 1);
        }}
      >
        {page - 1}
      </PageBtn>
      <PageBtn style={{ backgroundColor: "#ca4949ff", color: "white" }}>
        {page}
      </PageBtn>
      <PageBtn
        onClick={() => {
          setPage(page + 1);
        }}
      >
        {page + 1}
      </PageBtn>
      <Next
        onClick={() => {
          setPage(page + 1);
        }}
      >
        {"Next"}
      </Next>
    </Container>
  );
};

export default Pagination;
