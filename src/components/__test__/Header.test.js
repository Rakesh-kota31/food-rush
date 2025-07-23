import HeaderComponent from "../HeaderComponent";
import { render, screen, fireEvent } from "@testing-library/react";
import appStore from "../../utils/appStore";
import { Provider } from "react-redux";
import { UserContext } from "../../utils/constants";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

test("Should render header component", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>  
                <UserContext.Provider value={{ logged_in: "rakesh" }}>
                    <HeaderComponent />
                </UserContext.Provider>
            </Provider>
        </BrowserRouter>
    );

    const loginbtn = screen.getByRole("button");

    fireEvent.click(loginbtn);

    const loginbtnafter = screen.getByText("rakesh");

    expect(loginbtnafter).toBeInTheDocument()
})