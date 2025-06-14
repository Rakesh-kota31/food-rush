import React from "react";
import ReactDOM from "react-dom/client";
import HeaderComponent from "./components/HeaderComponent";
import BodyComponent from "./components/BodyComponent";
import {createBrowserRouter, RouterProvider, Outlet} from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Cart from "./components/Cart";
import Error from "./components/Error"
import RestaurantMenu from "./components/RestaurantMenu";


const AppComponent = () => {
    return (
        <div>
            <HeaderComponent />
            <Outlet />
        </div>
    )
}

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <AppComponent />,
            children: [
                {
                    path: "/",
                    element: <BodyComponent />
                },
                {
                    path: "/home",
                    element: <BodyComponent />
                },
                {
                    path: "/about",
                    element: <About />
                },
                {
                    path: "/contact",
                    element: <Contact />
                },
                {
                    path: "/cart",
                    element: <Cart />
                },
                {
                    path: "/restaurants/:resID",
                    element: <RestaurantMenu />
                }
            ],
            errorElement: <Error />,
        }
    ]
)

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);