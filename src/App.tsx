import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';
import { SearchModal } from './components/common/SearchModal';
import { HomeView } from './components/customer/HomeView';
import { CatalogView } from './components/customer/CatalogView';
import { ProductDetailView } from './components/customer/ProductDetailView';
import { CartView } from './components/customer/CartView';
import { CheckoutView } from './components/customer/CheckoutView';
import { PaymentView } from './components/customer/PaymentView';
import { AccountView } from './components/customer/AccountView';
import { AdminView } from './components/admin/AdminView';

const MainLayout: React.FC = () => {
  const { view } = useStore();

  const isAdminView = view.startsWith('admin-');

  if (isAdminView) {
    return (
      <div className="min-h-screen bg-gray-50/80">
        <AdminView />
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/30 font-sans text-slate-900 selection:bg-slate-900 selection:text-white">
      <Navbar />
      <SearchModal />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {view === 'home' && <HomeView />}
        {view === 'catalog' && <CatalogView />}
        {view === 'product-detail' && <ProductDetailView />}
        {view === 'cart' && <CartView />}
        {view === 'checkout' && <CheckoutView />}
        {view === 'payment' && <PaymentView />}
        {view === 'account' && <AccountView />}
      </main>

      <Footer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}
