import { About } from './components/about';
import { ChatWidget } from './components/chat-widget';
import { Contact } from './components/contact';
import { Hero } from './components/hero';
import { SiteHeader } from './components/site-header';
import { Work } from './components/work';

function App() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <About />
      </main>
      <Contact />
      <ChatWidget />
    </div>
  );
}

export default App;
