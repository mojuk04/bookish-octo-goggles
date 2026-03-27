import "./card.css";
import { useNavigate } from "react-router-dom";

const Card = ({ recipes }) => {
  const navigate = useNavigate();
  console.log(recipes);
  return (
    <section className="recipe-card">
      <div className="recipe-container">
        {recipes.map((recipe) => {
          const { id, title, image } = recipe;
          return (
            <div className="food-recipe" key={id}>
              <h2>{title}</h2>
              <img src={image} alt="" />
              <button onClick={() => navigate("detail", { state: recipe })}>
                More Details
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Card;
