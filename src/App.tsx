import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Index from "./pages/Index";
import MergePage from "./pages/MergePage";
import SplitPage from "./pages/SplitPage";
import PageNumbersPage from "./pages/PageNumbersPage";
import CompressPage from "./pages/CompressPage";
import RotatePage from "./pages/RotatePage";
import WatermarkPage from "./pages/WatermarkPage";
import ProtectPage from "./pages/ProtectPage";
import UnlockPage from "./pages/UnlockPage";
import JpgToPdfPage from "./pages/JpgToPdfPage";
import OrganizePage from "./pages/OrganizePage";
import PdfToImagePage from "./pages/PdfToImagePage";
import ImageCompressorPage from "./pages/ImageCompressorPage";
import QrCodePage from "./pages/QrCodePage";
import OcrPage from "./pages/OcrPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import PrivacyPage from "./pages/PrivacyPage";
import CookiesPage from "./pages/CookiesPage";
import TermsPage from "./pages/TermsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/merge" element={<MergePage />} />
            <Route path="/split" element={<SplitPage />} />
            <Route path="/page-numbers" element={<PageNumbersPage />} />
            <Route path="/compress" element={<CompressPage />} />
            <Route path="/rotate" element={<RotatePage />} />
            <Route path="/watermark" element={<WatermarkPage />} />
            <Route path="/protect" element={<ProtectPage />} />
            <Route path="/unlock" element={<UnlockPage />} />
            <Route path="/jpg-to-pdf" element={<JpgToPdfPage />} />
            <Route path="/organize" element={<OrganizePage />} />
            <Route path="/pdf-to-image" element={<PdfToImagePage />} />
            <Route path="/image-compressor" element={<ImageCompressorPage />} />
            <Route path="/qr-code" element={<QrCodePage />} />
            <Route path="/ocr" element={<OcrPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/coming-soon/:tool" element={<ComingSoonPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
