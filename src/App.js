import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
    return (
        <Provider store={store}>
            <div className="container">
                <h1>Список дел</h1>
                <TodoForm />
                <TodoList />
            </div>
        </Provider>
    );
}

export default App;
