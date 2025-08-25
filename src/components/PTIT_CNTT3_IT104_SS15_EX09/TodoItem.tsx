import React, { Component } from "react";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

type Props = {
    todo: Todo;
    onToggle: (id: number) => void;
    onEdit: (todo: Todo) => void;
    onDelete: (todo: Todo) => void;
};

export default class TodoItem extends Component<Props> {
    render() {
        const { todo, onToggle, onEdit, onDelete } = this.props;
        return (
            <li>
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                />
                <span
                    style={{
                        textDecoration: todo.completed ? "line-through" : "none",
                        marginRight: "10px",
                    }}
                >
                    {todo.text}
                </span>
                <button onClick={() => onEdit(todo)}>Sửa</button>
                <button onClick={() => onDelete(todo)}>Xóa</button>
            </li>
        );
    }
}
