import { BrowserRouter, Route, Routes } from "react-router";
import { ProductsListing } from "./view/ProductsListing";
import { ProductListingLayout } from "./components/ProductListingLayout";
import { Contacts } from "./view/Contacts";
import { Layout } from "./components/Layout";
import { ProductDetails } from "./view/ProductDetail";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" Component={Layout}>
            <Route Component={ProductListingLayout}>
              <Route index Component={ProductsListing} />
              <Route path=":id" Component={ProductDetails} />
            </Route>
            <Route path="/contacts" Component={Contacts} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

/*

/
/home
  -index
  -/home/city
/about
/about/:id ----c

/about/owiewoe
/about/777

*/
