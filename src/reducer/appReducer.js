export const appReducer = (state, action) => {
  switch (action.type) {
    case "ADD_FAVORITE":
      if (state.favorites.find(item => item.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        favorites: [...state.favorites, action.payload]
      };

    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter(
          item => item.id !== action.payload
        )
      };

    case "CLEAR_FAVORITES":
      return {
        ...state,
        favorites: []
      };

    default:
      return state;
  }
};