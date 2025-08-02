import { v4 as uuid } from "uuid";

export const WishlistReducer = (state, { type, payload }) => {
  switch (type) {
    case "TEXT":
      return {
        ...state,
        text: payload,
      };
    case "ADD_TO_WISHLIST":
      return {
        ...state,
        wishlist: [
          ...state.wishlist,
          {
            _id: uuid(),
            title: payload,
            checked: false,
          },
        ],
        text: "",
      };
    case "TOGGLE_CHECKED":
      return {
        ...state,
        wishlist: state.wishlist.map((item) =>
          item._id === payload
            ? { ...item, checked: !item.checked }
            : item
        ),
      };
    case "DELETE_FROM_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.filter((item) => item._id !== payload),
      };
    default:
      return state;
  }
};
