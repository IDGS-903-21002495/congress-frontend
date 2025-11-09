import { createBrowserRouter } from "react-router-dom";
import LayoutPublic from "../layout/LayoutPublic.jsx";
import Home from "./Home.jsx";
import Participants from "./Participants.jsx";
import Register from "./Register.jsx";
import Badge from "./Badge.jsx";
import NotFound from "./NotFound.jsx";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <LayoutPublic></LayoutPublic>, 
        errorElement: <NotFound></NotFound>,
        children: [
            {
                path: "/",
                index: true,
                element: <Home></Home>,
            }, 
            {
                path: "/participantes", 
                element: <Participants></Participants>
            }, 
            {
                path: "/registro",
                element: <Register></Register>
            }, 
            {
                path: "/gafete/:id",
                element: <Badge></Badge>
            },
            {
                path: "/gafete",
                element: <Badge></Badge>
            }

        ]
    }
]);