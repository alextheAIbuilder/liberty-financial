import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LenderLogos from "@/components/LenderLogos";
import LoanTypes from "@/components/LoanTypes";
import HowItWorks from "@/components/HowItWorks";
import SuccessStories from "@/components/SuccessStories";
import QualificationChecker from "@/components/QualificationChecker";
import FAQ from "@/components/FAQ";
import ApplicationCTA from "@/components/ApplicationCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LenderLogos />
      <LoanTypes />
      <HowItWorks />
      <SuccessStories />
      <QualificationChecker />
      <FAQ />
      <ApplicationCTA />
      <Footer />
    </main>
  );
}
