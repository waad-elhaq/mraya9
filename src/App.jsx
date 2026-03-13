import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Purchase from './pages/Purchase';
import RouteErrorPage from './pages/RouteErrorPage';

async function loadProducts() {
  const response = await fetch('/bestSellers.json');
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

async function loadProductById({ params }) {
  const products = await loadProducts();
  const product = products.find((item) => String(item.id) === String(params.productId));

  if (!product) {
    throw new Response('Product not found', { status: 404, statusText: 'Product not found' });
  }

  return product;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />, // wrap all pages with header/nav
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'products',
        element: <Products />,
        loader: loadProducts,
      },
      {
        path: 'products/:productId',
        element: <ProductDetail />,
        loader: loadProductById,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'purchase',
        element: <Purchase />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
