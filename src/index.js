import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { BookProvider } from "./context/BookContext";

ReactDOM.render(
  <BookProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </BookProvider>,
  document.getElementById("root")
);
