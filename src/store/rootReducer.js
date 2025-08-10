import { combineReducers } from 'redux';
import todosReducer from './todosSlice';
import uiReducer from './uiSlice';

const rootReducer = combineReducers({
    todos: todosReducer,
    ui: uiReducer,
});

export default rootReducer;
