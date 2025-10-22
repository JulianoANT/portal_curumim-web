import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TeamSection from "@/components/TeamSection";
import PodcastSection from "@/components/PodcastSection";
import BlogSection from "@/components/BlogSection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TeamSection />
        <PodcastSection />
        <BlogSection />
        <VideoSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
