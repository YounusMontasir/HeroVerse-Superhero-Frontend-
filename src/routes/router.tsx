import MainLayout from "@/layout/MainLayout";
import AllSeperHeros from "@/pages/AllSeperHeros";
import SuperHeroDetails from "@/pages/SuperHeroDetails";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
        {
            path: "/",
            element: <AllSeperHeros></AllSeperHeros>,
        },
        {
            path: "/details/:id",
            element: <SuperHeroDetails></SuperHeroDetails>,
        }
    ]
  },
]);