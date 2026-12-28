import React from "react";
import ReactDOM from "react-dom/client";
const element = React.createElement(
    "p",
    null,
    "Hello Salma! This is React without JSX."
);
const root = ReactDOM.createRoot(
    document.getElementById("root")
);
root.render(element);