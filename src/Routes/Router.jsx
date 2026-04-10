import { createBrowserRouter } from "react-router";
import Root from "../Root";
import Home from "../Pages/Home/Home";
import ListedBooks from "../Pages/Listed/ListedBooks";
import PagesToRead from "../Pages/PagesToRead/PagesToRead";
import Error from "../Component/Error";
import BookDetails from "../Pages/Books/BookDetails";




export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <Error></Error> ,
    children: [
      {
        path: '/',
        Component:Home
      },
      {
        path: '/listedbooks',
        Component:ListedBooks
      },
      {
        path: '/pagestoread',
        Component:PagesToRead
      },
      {
        path: '/:id',
        Component:BookDetails
      }
      
    ]
  },
]);