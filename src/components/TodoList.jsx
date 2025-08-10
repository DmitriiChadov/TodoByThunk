import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, deleteTodo, toggleTodo } from '../store/todosSlice';
import { setSearchTerm, toggleSort } from '../store/uiSlice';

const TodoList = () => {
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.todos.items || []);
    const loading = useSelector((state) => state.todos.loading);
    const error = useSelector((state) => state.todos.error);
    const searchTerm = useSelector((state) => state.ui.searchTerm);
    const sorted = useSelector((state) => state.ui.sorted);

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error}</p>;

    const filteredTodos = todos
        .filter((todo) =>
            todo.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()),
        )
        .sort((a, b) => (sorted ? a.title.localeCompare(b.title) : 0));

    if (loading) return <p>Загрузка дел...</p>;

    return (
        <div>
            <input
                type="text"
                placeholder="Поиск дела..."
                value={searchTerm}
                onChange={(event) => dispatch(setSearchTerm(event.target.value))}
            />

            <button onClick={() => dispatch(toggleSort())}>
                {sorted ? 'Отменить сортировку' : 'Сортировать по алфавиту'}
            </button>

            {filteredTodos.map((todo) => (
                <div key={todo.id} className="todo-item">
                    <span
                        style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            cursor: 'pointer',
                        }}
                        onClick={() => dispatch(toggleTodo(todo))}
                    >
                        {todo.title}
                    </span>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
                </div>
            ))}
        </div>
    );
};

export default TodoList;
