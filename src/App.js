import React from "react"; // default export
import { createRoot } from "react-dom/client";

const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Welcome to Padre Gino's"),
    React.createElement(Pizza, {
      name: "some name",
      description: "some description",
    }),
    React.createElement(Pizza, {
      name: "some name 2",
      description: "some description 2",
    }),
    React.createElement(Pizza, {
      name: "some name 3 ",
      description: "some description 3",
    }),
  ]);
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(React.createElement(App));
