import Heropage from "./Heropage";
import Latest_Release from "./Latest_Release";
import Drama_shows from "./Drama_shows";
import Trending_sports from "./Trending_sports";
import Footer from "./Footer";

export default function Home() {
  return (
    <>
      <Heropage />
      <Latest_Release />
      <Drama_shows />
      <Trending_sports />
      <Footer />
    </>
  );
}