import React, { Component } from "react";
import TodoItem from "./TodoItem";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

type Props = {
    todos: Todo[];
    onToggle: (id: number) => void;
    onEdit: (todo: Todo) => void;
    onDelete: (todo: Todo) => void;
};

export default class TodoList extends Component<Props> {
    render() {
        return (
            <ul>
                {this.props.todos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={this.props.onToggle}
                        onEdit={this.props.onEdit}
                        onDelete={this.props.onDelete}
                    />
                ))}
            </ul>
        );
    }
}
