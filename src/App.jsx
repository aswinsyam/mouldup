import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Preloader } from './components/common/Preloader';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Coach } from './pages/Coach';
import { Transformations } from './pages/Transformations';
import { TransformationDetails } from './pages/TransformationDetails';
import { Coaching } from './pages/Coaching';
import { Ebooks } from './pages/Ebooks';
import { EbookDetails } from './pages/EbookDetails';
import { Community } from './pages/Community';
import { BMICalculator } from './pages/BMICalculator';
import { FAQ } from './pages/FAQ';
import { Resources } from './pages/Resources';
import { ArticleDetails } from './pages/ArticleDetails';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Preloader />
        <BrowserRouter>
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
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
