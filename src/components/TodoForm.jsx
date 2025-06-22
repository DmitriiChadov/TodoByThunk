import { useState } from 'react';

const TodoForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!title.trim()) return;

        const newTodo = {
            title,
            completed: false,
        };

        fetch('http://localhost:3001/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTodo),
        })
            .then((response) => response.json())
            .then((data) => {
                setTitle('');
                onAdd();
            });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Добавить дело..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />
        </form>
    );
};

export default TodoForm;
