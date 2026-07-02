import Hero from "../components/Hero";
import About from "../components/About";
import TechStack from "../components/TechStack";
import Achievements from "../components/Achievements";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Box } from "@mui/material";

function Home() {
  return (
    <Box>
      <Navbar />
      <Box
        sx={{
          backgroundColor: "background.default",
        }}
      >
        <Hero />
        <About />
        <TechStack />
        <Achievements />
      </Box>
      <Footer />
    </Box>
  );
}

export default Home;    