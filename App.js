import React from "react";
import ReactDOM from "react-dom/client";

const jsxHeading = (<div id="parent">
    <h1>H1 tag</h1>
    <p>Paragraph tag</p>
  </div> 
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading);