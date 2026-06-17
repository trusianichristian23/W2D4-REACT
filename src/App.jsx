import 'bootstrap/dist/css/bootstrap.min.css';
import MyNav from './MyNav';
import MyFooter from './MyFooter';
import Welcome from './Welcome';
import AllTheBooks from './AllTheBooks';
import historyBooks from './history.json';

function App() {
  console.log("Dati caricati:", historyBooks);

  return (
    <div className="d-flex flex-column min-vh-100">
      <MyNav />
      <main className="flex-grow-1">
        <Welcome />
        <AllTheBooks books={historyBooks} />
      </main>
      <MyFooter />
    </div>
  );
}

export default App;