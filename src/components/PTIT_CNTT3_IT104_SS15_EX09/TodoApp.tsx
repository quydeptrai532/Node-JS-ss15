import React, { Component } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import ConfirmModal from "./ComfirmModal";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

type State = {
    todos: Todo[];
    editingTodo: Todo | null;
    showModal: boolean;
    todoToDelete: Todo | null;
};

export default class TodoApp extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            todos: [],
            editingTodo: null,
            showModal: false,
            todoToDelete: null,
        };
    }

    componentDidMount() {
        const stored = localStorage.getItem("todos");
        if (stored) {
            this.setState({ todos: JSON.parse(stored) });
        }
    }

    saveToStorage = (todos: Todo[]) => {
        localStorage.setItem("todos", JSON.stringify(todos));
    };

    handleAdd = (text: string) => {
        if (!text.trim()) {
            alert("Tên công việc không được để trống!");
            return;
        }
        if (this.state.todos.some((t) => t.text === text)) {
            alert("Tên công việc đã tồn tại!");
            return;
        }
        const newTodo: Todo = {
            id: Date.now(),
            text,
            completed: false,
        };
        const updated = [...this.state.todos, newTodo];
        this.setState({ todos: updated });
        this.saveToStorage(updated);
    };

    handleToggle = (id: number) => {
        const updated = this.state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.setState({ todos: updated });
        this.saveToStorage(updated);
    };

    handleDelete = (todo: Todo) => {
        this.setState({ showModal: true, todoToDelete: todo });
    };

    confirmDelete = () => {
        if (!this.state.todoToDelete) return;
        const updated = this.state.todos.filter(
            (t) => t.id !== this.state.todoToDelete?.id
        );
        this.setState({ todos: updated, showModal: false, todoToDelete: null });
        this.saveToStorage(updated);
    };

    cancelDelete = () => {
        this.setState({ showModal: false, todoToDelete: null });
    };

    handleEdit = (todo: Todo) => {
        this.setState({ editingTodo: todo });
    };

    handleUpdate = (text: string) => {
        if (!text.trim()) {
            alert("Tên công việc không được để trống!");
            return;
        }
        if (
            this.state.todos.some(
                (t) => t.text === text && t.id !== this.state.editingTodo?.id
            )
        ) {
            alert("Tên công việc đã tồn tại!");
            return;
        }
        const updated = this.state.todos.map((t) =>
            t.id === this.state.editingTodo?.id ? { ...t, text } : t
        );
        this.setState({ todos: updated, editingTodo: null });
        this.saveToStorage(updated);
    };

    render() {
        return (
            <div>
                <h2>Todo App</h2>
                <TodoForm
                    onAdd={this.handleAdd}
                    onUpdate={this.handleUpdate}
                    editingTodo={this.state.editingTodo}
                />
                <TodoList
                    todos={this.state.todos}
                    onToggle={this.handleToggle}
                    onEdit={this.handleEdit}
                    onDelete={this.handleDelete}
                />
                {this.state.showModal && (
                    <ConfirmModal
                        onConfirm={this.confirmDelete}
                        onCancel={this.cancelDelete}
                    />
                )}
            </div>
        );
    }
}
