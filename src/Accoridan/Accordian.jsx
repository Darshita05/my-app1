import React, { useState } from "react";
import questions from "./api";
import "./accordion.css";
import MyAccordion from "./MyAccordion";

const Accordion = () => {
  const [data] = useState(questions);

  return (
    <>
      <section className="main-div">
        <h1>React Question Answer</h1>
        {data.map((currElem) => {
          return <MyAccordion key={currElem.id} {...currElem} />;
        })}
      </section>
    </>
  );
};

export default Accordion;