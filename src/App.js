import "./App.css";
import { useReducer } from "react";
import { WishlistReducer } from "./reducer/wishlist";

function App() {
  const initialState = {
    text: "",
    wishlist: [],
  };

  const [{ text, wishlist }, wishlistDispatch] = useReducer(
    WishlistReducer,
    initialState
  );

  const onInputChange = (event) => {
    wishlistDispatch({
      type: "TEXT",
      payload: event.target.value,
    });
  };

  const onAddClick = () => {
    const trimmed = text.trim();
    if (trimmed !== "") {
      wishlistDispatch({
        type: "ADD_TO_WISHLIST",
        payload: trimmed,
      });
    }
  };

  const onCheckboxClick = (id) => {
    wishlistDispatch({
      type: "TOGGLE_CHECKED",
      payload: id,
    });
  };

  const onDeleteClick = (id) => {
    wishlistDispatch({
      type: "DELETE_FROM_WISHLIST",
      payload: id,
    });
  };

  return (
    <div className="app-container">
      <h1>🌟 Wishlist App</h1>
      <div className="input-section">
        <input
          onChange={onInputChange}
          value={text}
          placeholder="Enter an item..."
        />
        <button onClick={onAddClick}>Add</button>
      </div>

      <div className="wishlist-section">
        <h2>Your Wishlist</h2>
        {wishlist.length > 0 ? (
          wishlist.map((item) => (
            <div key={item._id} className="wishlist-item">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => onCheckboxClick(item._id)}
              />
              <span className={item.checked ? "struck" : ""}>
                {item.title}
              </span>
              <button onClick={() => onDeleteClick(item._id)}>🗑️</button>
            </div>
          ))
        ) : (
          <p className="empty-text">Your wishlist is empty.</p>
        )}
      </div>
    </div>
  );
}

export default App;
