import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import DistrictsDirectoryPage from './pages/DistrictsDirectoryPage';
import DistrictPage from './pages/DistrictPage';
import ProcessPage from './pages/ProcessPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';
import TestimonialsPage from './pages/TestimonialsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* English Routes (Default — NO URL prefix change) */}
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServicesPage />} />
        <Route path="districts" element={<DistrictsDirectoryPage />} />
        <Route path="districts/:slug" element={<DistrictPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="process" element={<ProcessPage />} />
        <Route path="why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="testimonials" element={<TestimonialsPage mode="testimonials" />} />
        <Route path="reviews" element={<TestimonialsPage mode="reviews" />} />

        {/* Arabic Routes (/ar Prefix, RTL) */}
        <Route path="ar" element={<HomePage />} />
        <Route path="ar/about" element={<AboutPage />} />
        <Route path="ar/services" element={<ServicesPage />} />
        <Route path="ar/services/:slug" element={<ServicesPage />} />
        <Route path="ar/districts" element={<DistrictsDirectoryPage />} />
        <Route path="ar/districts/:slug" element={<DistrictPage />} />
        <Route path="ar/gallery" element={<GalleryPage />} />
        <Route path="ar/faq" element={<FAQPage />} />
        <Route path="ar/contact" element={<ContactPage />} />
        <Route path="ar/process" element={<ProcessPage />} />
        <Route path="ar/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="ar/testimonials" element={<TestimonialsPage mode="testimonials" />} />
        <Route path="ar/reviews" element={<TestimonialsPage mode="reviews" />} />

        {/* Urdu Routes (/ur Prefix, RTL) */}
        <Route path="ur" element={<HomePage />} />
        <Route path="ur/about" element={<AboutPage />} />
        <Route path="ur/services" element={<ServicesPage />} />
        <Route path="ur/services/:slug" element={<ServicesPage />} />
        <Route path="ur/districts" element={<DistrictsDirectoryPage />} />
        <Route path="ur/districts/:slug" element={<DistrictPage />} />
        <Route path="ur/gallery" element={<GalleryPage />} />
        <Route path="ur/faq" element={<FAQPage />} />
        <Route path="ur/contact" element={<ContactPage />} />
        <Route path="ur/process" element={<ProcessPage />} />
        <Route path="ur/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="ur/testimonials" element={<TestimonialsPage mode="testimonials" />} />
        <Route path="ur/reviews" element={<TestimonialsPage mode="reviews" />} />

        {/* Fallback 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
