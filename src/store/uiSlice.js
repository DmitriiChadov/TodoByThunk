const initialState = {
    searchTerm: '',
    sorted: false,
};

const uiReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_SEARCH_TERM':
            return { ...state, searchTerm: action.payload };
        case 'TOGGLE_SORT':
            return { ...state, sorted: !state.sorted };
        default:
            return state;
    }
};

export const setSearchTerm = (term) => ({
    type: 'SET_SEARCH_TERM',
    payload: term,
});

export const toggleSort = () => ({ type: 'TOGGLE_SORT' });

export default uiReducer;
