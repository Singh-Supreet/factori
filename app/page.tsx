import { AnnouncementBar } from "@/components/AnnouncementBar";
import { BulkCta } from "@/components/BulkCta";
import { Clients } from "@/components/Clients";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StockBoard } from "@/components/board/StockBoard";
import { WhyBuyers } from "@/components/WhyBuyers";

export default function LiveStockPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <StockBoard />
        <WhyBuyers />
        <Clients />
        <BulkCta />
      </main>
      <Footer />
    </>
  );
}
