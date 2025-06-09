import './App.css';
import { Header } from './components/global/Header';
import { Footer } from './components/global/Footer';
import { Body } from './components/main/Body';

function App() {
  return (
    <main className="App">
      <Header />
      <Body />
      <Footer />
    </main>
  );
}

export default App;
