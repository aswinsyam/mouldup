import React, { lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Preloader } from './components/common/Preloader';

// Lazy-loaded pages (route-level code splitting)
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Coach = lazy(() => import('./pages/Coach').then((m) => ({ default: m.Coach })));
const Transformations = lazy(() =>
  import('./pages/Transformations').then((m) => ({ default: m.Transformations }))
);
const TransformationDetails = lazy(() =>
  import('./pages/TransformationDetails').then((m) => ({ default: m.TransformationDetails }))
);
const Coaching = lazy(() => import('./pages/Coaching').then((m) => ({ default: m.Coaching })));
const Ebooks = lazy(() => import('./pages/Ebooks').then((m) => ({ default: m.Ebooks })));
const EbookDetails = lazy(() =>
  import('./pages/EbookDetails').then((m) => ({ default: m.EbookDetails }))
);
const Community = lazy(() => import('./pages/Community').then((m) => ({ default: m.Community })));
const BMICalculator = lazy(() =>
  import('./pages/BMICalculator').then((m) => ({ default: m.BMICalculator }))
);
const FAQ = lazy(() => import('./pages/FAQ').then((m) => ({ default: m.FAQ })));
const Resources = lazy(() => import('./pages/Resources').then((m) => ({ default: m.Resources })));
const ArticleDetails = lazy(() =>
  import('./pages/ArticleDetails').then((m) => ({ default: m.ArticleDetails }))
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })));
const Signup = lazy(() => import('./pages/Signup').then((m) => ({ default: m.Signup })));
const ForgotPassword = lazy(() =>
  import('./pages/ForgotPassword').then((m) => ({ default: m.ForgotPassword }))
);
const Cart = lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })));
const OrderSuccess = lazy(() =>
  import('./pages/OrderSuccess').then((m) => ({ default: m.OrderSuccess }))
);
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));


const PageRoutes = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="coach" element={<Coach />} />
      <Route path="transformations" element={<Transformations />} />
      <Route path="transformations/:id" element={<TransformationDetails />} />
      <Route path="coaching" element={<Coaching />} />
      <Route path="ebooks" element={<Ebooks />} />
      <Route path="ebooks/:id" element={<EbookDetails />} />
      <Route path="community" element={<Community />} />
      <Route path="bmi-calculator" element={<BMICalculator />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="resources" element={<Resources />} />
      <Route path="resources/:slug" element={<ArticleDetails />} />
      <Route path="contact" element={<Contact />} />
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="cart" element={<Cart />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="order-success" element={<OrderSuccess />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Preloader />
        <BrowserRouter>
          <PageRoutes />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
