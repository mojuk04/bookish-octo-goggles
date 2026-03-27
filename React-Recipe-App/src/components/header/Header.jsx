import "./header.css";

const Header = ({ query, setQuery, getRecipes }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    getRecipes();
  };

  return (
    <section className="header-section">
      <h3>Your Recipe App</h3>
      <form onSubmit={handleSubmit}>
        <input
          required
          placeholder="Enter a Food Type to Search for Recipe"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search Recipe</button>
      </form>
    </section>
  );
};

export default Header;
