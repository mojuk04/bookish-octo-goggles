import { useState } from "react";
import "./home.css";
import Header from "../../components/header/Header";
import Card from "../../components/card/Card";

const Home = () => {
  const apiKey = "5eb141db4aaf46bc83528dee5ae91e8d";
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  async function getRecipes() {
    const url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&apiKey=${apiKey}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setRecipes(data.results));
  }

  return (
    <section className="home-section">
      <Header query={query} setQuery={setQuery} getRecipes={getRecipes} />
      <Card recipes={recipes} setRecipes={setRecipes} />
    </section>
  );
};

export default Home;
