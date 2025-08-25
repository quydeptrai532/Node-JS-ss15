import React, { Component } from "react";

type Props = {
    onAdd: (text: string) => void;
    onUpdate: (text: string) => void;
    editingTodo: { id: number; text: string } | null;
};

type State = {
    input: string;
};

export default class TodoForm extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { input: "" };
    }

    componentDidUpdate(prevProps: Props) {
        if (
            this.props.editingTodo &&
            this.props.editingTodo !== prevProps.editingTodo
        ) {
            this.setState({ input: this.props.editingTodo.text });
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ input: e.target.value });
    };

    handleSubmit = () => {
        if (this.props.editingTodo) {
            this.props.onUpdate(this.state.input);
        } else {
            this.props.onAdd(this.state.input);
        }
        this.setState({ input: "" });
    };

    render() {
        return (
            <div>
                <input
                    type="text"
                    value={this.state.input}
                    onChange={this.handleChange}
                    placeholder="Nhập công việc..."
                />
                <button onClick={this.handleSubmit}>
                    {this.props.editingTodo ? "Cập nhật" : "Thêm"}
                </button>
            </div>
        );
    }
}
