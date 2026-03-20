import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Tasks } from "./components/Tasks";
import { CreateTask } from "./components/CreateTask";
import { Places } from "./components/Places";
import { Events } from "./components/Events";
import { Profile } from "./components/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "tasks", Component: Tasks },
      { path: "tasks/new", Component: CreateTask },
      { path: "places", Component: Places },
      { path: "events", Component: Events },
      { path: "profile", Component: Profile },
    ],
  },
]);
