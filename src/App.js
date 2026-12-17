import Heropage from './components/Heropage';
import Latest_Release from './components/Latest_Release';
import Drama_shows from './components/Drama_shows';
import Trending_sports from './components/Trending_sports';
import Footer from './components/Footer';
import Main_HeroPage from './components/Main_HeroPage';
function App() {
  return (
    <div className="bg-black overflow-hidden" >
     <Main_HeroPage/>
     <Latest_Release/>
     <Drama_shows/>
     <Trending_sports/>
     <Footer/>
    </div>
  );
}

export default App;
