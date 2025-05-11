import React from "react";
import ReactDOM from "react-dom/client";

// This is a simple React component that renders a heading or React element
const jsxHeading = (<div id="parent">
    <h1>H1 tag</h1>
    <p>Paragraph tag</p>
  </div> 
);

// React Functional Component -> React Functional component is a JS fucntion that return a react or JSX element or object

const HeadingComponent = () => <h1>This is a Heading</h1>;

const HeadingComponent2 = () => {
    return <h1>This is a Heading</h1>;
}

// Component Composition
const CompositionExample = () => {
    return (
        <div>
            <h1>Composition Example</h1>
            {12345}
            {HeadingComponent()}
            <HeadingComponent/>
            <HeadingComponent2></HeadingComponent2>
        </div>
);
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CompositionExample/>);