import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router/dom';
import { router } from './Routes/Router.jsx';
import ContextApi from './ContextApi/ContextApi.jsx';


createRoot(document.getElementById('root')).render( 

  <ContextApi>

    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>

  </ContextApi>
);

// Process of using Context API

// value of read & wishlist can access from anywhere

//  to use the value of read & wishlist -->>
//   const { read, setRead, wishlist, setWishlist } = useContext(ContextApiData);