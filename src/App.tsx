import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ToastStack from './components/ToastStack';
import Marketplace from './pages/Marketplace';
import ProductDetail from './pages/ProductDetail';
import CommunityFeed from './pages/CommunityFeed';
import PostDetail from './pages/PostDetail';
import MyCollection from './pages/MyCollection';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Marketplace />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/feed" element={<CommunityFeed />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/collection" element={<MyCollection />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <ToastStack />
    </div>
  );
}
