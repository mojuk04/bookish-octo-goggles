import "./header.css";

const Header = ({ getRecipe, query, setQuery }) => {
  return (
    <section className="header-section">
      <h4>
        Hey there, welcome to your recipe app, enter what you have to search for
        recipe
      </h4>
      <form className="recipe-search" onSubmit={getRecipe}>
        <input
        required
          type="text"
          name="meal"
          id="meal"
          placeholder="Egg? Rice?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button>Search for Recipe</button>
      </form>
    </section>
  );
};

export default Header;
