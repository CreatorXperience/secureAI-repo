import { createBrowserRouter } from "react-router-dom";

import App from "../App";

const browserRouter = createBrowserRouter([
  {
    element: <App />,
    path: "/",
  },
]);

export default browserRouter;
