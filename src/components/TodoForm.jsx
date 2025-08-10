import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, fetchTodos } from '../store/todosSlice';

const TodoForm = () => {
    const [title, setTitle] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!title.trim()) return;

        dispatch(addTodo(title)).then(() => {
            dispatch(fetchTodos());
        });
        setTitle('');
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
