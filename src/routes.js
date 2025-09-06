import { createBrowserRouter } from "react-router-dom";
import ProductList from "./Pages/ProductList.js/ProductList";
import ShopApplicationWrapper from "./Pages/ProductList.js/ShopApplicationWrapper";
import Shop from "./Shop"

export const router = createBrowserRouter([
    {
       path:"/",
       element: <ShopApplicationWrapper/>,
       children:[
        {
           path:"/",
           element:<Shop/>
        },
        {
           path:"/women",
           element:<ProductList categorytype={'WOMEN'}/>
        },
        {
           path:"/men",
           element:<ProductList categorytype={'MEN'}/>
        },
        {
           path:"/kid",
           element:<ProductList categorytype={'KIDS'}/>
        },
        {
           path:"/kid",
           element:<ProductList categorytype={'ACCESSORIES'}/>
        }
      ]
    }
]);
