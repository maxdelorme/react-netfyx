import "./App.css";
import Header from "./assets/components/Header";
import Section from "./assets/components/Section";
import dataMovies from "./assets/json/movies.json";

function App() {
  return (
    <>
      <Header title="Netflixxx"></Header>
      {dataMovies.map((cat) => (
        <Section
          key={cat.category}
          cat={cat.category}
          imgs={cat.images}
        ></Section>
      ))}
    </>
  );
}

export default App;
