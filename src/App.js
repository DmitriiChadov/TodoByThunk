import { useEffect, useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
    const [todos, setTodos] = useState([]);

    const refreshTodos = () => {
        fetch('http://localhost:3001/todos')
            .then((response) => response.json())
            .then((data) => setTodos(data));
    };

    useEffect(() => {
        refreshTodos();
    }, []);

    return (
        <div className="container">
            <h1>Список дел</h1>
            <TodoForm onAdd={refreshTodos} />
            <TodoList todos={todos} setTodos={setTodos} />
        </div>
    );
}

export default App;
