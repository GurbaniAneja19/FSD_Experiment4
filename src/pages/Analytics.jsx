import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Analytics = () => {
  const { favorites, totalFavorites, dispatch } = useContext(AppContext);

  return (
    <div className="container">
      <h1>📊 Analytics</h1>
      <h2>Total Favorites: {totalFavorites}</h2>

      {favorites.map(item => (
        <div key={item.id} className="card">
          <h3>{item.title}</h3>
          <button
            onClick={() =>
              dispatch({ type: "REMOVE_FAVORITE", payload: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}

      {favorites.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR_FAVORITES" })}>
          Clear All
        </button>
      )}
    </div>
  );
};

export default Analytics;