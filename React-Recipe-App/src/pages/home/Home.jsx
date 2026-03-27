import Header from "../../components/header/Header";
import Card from "../../components/card/Card";
import { useState } from "react";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState("");
  const apiKey = "3788f31e0658482abf5667501f96dca0";
  const apiUrl = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${query}&maxFat=25&number=10`;

  const getRecipe = async (e) => {
    e.preventDefault();
    const response = await fetch(apiUrl);
    const data = await response.json();
    setRecipes(data.results);
    setQuery("");
  };

  return (
    <>
      <Header
        getRecipe={getRecipe}
        query={query}
        setQuery={setQuery}
        recipes={recipes}
      />
      <Card recipes={recipes} />
    </>
  );
};

export default Home;
