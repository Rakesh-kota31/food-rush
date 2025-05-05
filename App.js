import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
    "div",
    {id: "parent"},
    "HI Rakesh Kota"
);

//console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);