import React, { useState } from 'react';

const TodoList = ({ todos, setTodos }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sorted, setSorted] = useState(false);

    const deleteTodo = (id) => {
        fetch(`http://localhost:3001/todos/${id}`, {
            method: 'DELETE',
        }).then(() => {
            setTodos(todos.filter((todo) => todo.id !== id));
        });
    };

    const toggleComplete = (todo) => {
        const updatedTodo = { ...todo, completed: !todo.completed };

        fetch(`http://localhost:3001/todos/${todo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTodo),
        }).then(() => setTodos(todos.map((t) => (t.id === todo.id ? updatedTodo : t))));
    };

    const filteredTodos = todos
        .filter((todo) =>
            todo.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()),
        )
        .sort((a, b) => (sorted ? a.title.localeCompare(b.title) : 0));

    return (
        <div>
            <input
                type="text"
                placeholder="Поиск дела..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />

            <button onClick={() => setSorted(!sorted)}>
                {sorted ? 'Отменить сортировку' : 'Сортировать по алфавиту'}
            </button>

            {filteredTodos.map((todo) => (
                <div key={todo.id} className="todo-item">
                    <span
                        style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            cursor: 'pointer',
                        }}
                        onClick={() => toggleComplete(todo)}
                    >
                        {todo.title}
                    </span>
                    <button onClick={() => deleteTodo(todo.id)}>❌</button>
                </div>
            ))}
        </div>
    );
};

export default TodoList;
