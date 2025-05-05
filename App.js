
const parent = React.createElement(
    "div",
    {id: "parent"},
    React.createElement(
        "div", 
        {id: "child1"}, 
        [React.createElement("h1", {}, "H1 Tag"), React.createElement("h1", {}, "Another H1 Tag")])
);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
const header = ReactDOM.createRoot(document.getElementById("header"));
header.render(parent);
root.render(parent);