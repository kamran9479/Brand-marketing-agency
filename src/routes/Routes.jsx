import {
  createBrowserRouter
} from "react-router-dom";
import App from "../App";
import Home from "../Pages/Home/Home";
import Services from '../Pages/services/Services';
import About from '../Pages/about/About'
import Portfolio from "../Pages/Portfolio/Portfolio";
import ReviewsPage from "../Pages/reviews/ReviewsPage";
import ServiceDetails from "../Pages/services/ServiceDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        
      },
      {
        path: '/services',
        element: <Services></Services>
      },
      {
        path: '/portfolio',
        element: <Portfolio></Portfolio>,
        loader: () => fetch('./PortfolioCard.json')



      },
      {
        path: '/about',
        element: <About></About>
      },

      {
        path: '/review',
        element: <ReviewsPage></ReviewsPage>
      },
      {
        path: "services/serviceDetails/:id",
        element: <ServiceDetails />,
        loader: async ({ params }) => {
          const response = await fetch("/Services.json");
          const data = await response.json();
          const service = data.services.find(s => s.id === params.id);
          if (!service) throw new Response("Not Found", { status: 404 });
          return service;
        }
      }

    ]
  },


]);
export default router;