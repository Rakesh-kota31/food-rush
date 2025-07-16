import React from "react";
import {UserContext} from "../utils/constants";

class UserClass extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            count : 0,
        }
        //console.log(this.props.name + " Constructor");
    }

    componentDidMount(){
        //console.log(this.props.name + " Did mount");
    }

    componentDidUpdate(prevProps, prevState){
        console.log("Update");
    }

    componentWillUnmount(){
        console.log("Unmounted");
    }

    render(){
        const {name, location} = this.props;
        //console.log(this.props.name + " Render");
        return (
            <div className="user-card">
                <button onClick={
                    () =>{
                        console.log("Count called");
                        this.setState({
                            count: this.state.count + 1,
                        })
                    }
                }>Count</button>
                <UserContext.Consumer >
                    {value => <div>{value.logged_in }</div>}
                </UserContext.Consumer>
                <h1>Count: {this.state.count}</h1>
                <h1>{name}</h1>
                <h2>{location}</h2>
                <h3>9030615335</h3>
            </div>
        )
    }
}

export default UserClass;