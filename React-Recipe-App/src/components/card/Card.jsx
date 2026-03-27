import "./card.css";
const Card = ({ recipes }) => {
  return (
    <section className="recipe-card">
      {recipes.map((recipe) => {
        const { title, id, image, nutrition } = recipe;
        return (
          <div key={id}>
            <h4>{title}</h4>
            <img src={image} alt="" />
            <>
              {nutrition.nutrients.map((nutrient, index) => {
                const { amount } = nutrient;
                return <p key={index + 1}>Fat: {amount} </p>;
              })}
            </>
          </div>
        );
      })}
    </section>
  );
};

export default Card;
