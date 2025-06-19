import React, { useEffect, useState } from 'react';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then((response) => response.json())
            .then((data) => {
                setTodos(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Ошибка загрузки данных', error);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            {loading ? (
                <div className="spinner">🔃 Загрузка...</div>
            ) : (
                todos.map((todo) => (
                    <div key={todo.id} className="todo-item">
                        <span
                            className={
                                todo.comleted ? 'completed todo-text' : 'todo-text'
                            }
                        >
                            {todo.title}
                        </span>
                        <span>{todo.comleted ? '🔲' : '✅'}</span>
                    </div>
                ))
            )}
        </div>
    );
};

export default TodoList;
