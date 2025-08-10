import { API_URL } from './api';

export const fetchTodos = () => async (dispatch) => {
    dispatch({ type: 'FETCH_TODOS_REQUEST' });
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        dispatch({ type: 'FETCH_TODOS_SUCCESS', payload: data });
    } catch (error) {
        dispatch({ type: 'FETCH_TODOS_FAILURE', payload: error.message });
    }
};

export const addTodo = (title) => async (dispatch) => {
    const newTodo = { title, completed: false };

    try {
        const responce = await fetch(API_URL, {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTodo),
        });
        const data = await responce.json();
        dispatch({ type: 'ADD_TODO', payload: data });
    } catch (error) {
        console.error('Failed to add todo', error);
    }
};

export const deleteTodo = (id) => async (dispatch) => {
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        dispatch({ type: 'DELETE_TODO', payload: id });
    } catch (error) {
        console.error('Failed to delete todo', error);
    }
};

export const toggleTodo = (todo) => async (dispatch) => {
    const updated = { ...todo, completed: !todo.completed };

    try {
        await fetch(`${API_URL}/${todo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updated),
        });
        dispatch({ type: 'TOGGLE_TODO', payload: updated });
    } catch (error) {
        console.error('Failed to update todo:', error);
    }
};

const initialState = {
    items: [],
    loading: false,
    error: null,
};

const todosReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'FETCH_TODOS_REQUEST':
            return { ...state, loading: true };
        case 'FETCH_TODOS_SUCCESS':
            return { ...state, loading: false, items: action.payload };
        case 'FETCH_TODOS_FAILURE':
            return { ...state, loading: false, error: action.payload };
        case 'ADD_TODO':
            return { ...state, items: [...state.items, action.payload] };
        case 'DELETE_TODO':
            return {
                ...state,
                items: state.items.filter((t) => t.id !== action.payload),
            };
        case 'TOGGLE_TODO':
            return {
                ...state,
                items: state.items.map((t) =>
                    t.id === action.payload.id ? action.payload : t,
                ),
            };
        default:
            return state;
    }
};

export default todosReducer;
