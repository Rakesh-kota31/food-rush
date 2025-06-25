import React from "react";
import UserClass from "./UserClass"

class About extends React.Component{
    constructor(props){
        super(props);

        //console.log("Parent Contructor");
    }

    componentDidMount(){
        //console.log("Parent Did Mount");
    }

    render(){
        //console.log("Parent Render")

        return (
            <div>
                <h1>About US</h1>
                <UserClass name="Raki" location="Vij"/>
            </div>
        )
    }
}

export default About;
