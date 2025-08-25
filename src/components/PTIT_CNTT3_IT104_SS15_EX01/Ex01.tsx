import React, { Component } from 'react'

type State = {
    email: string
}

export default class Ex01 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            email: ''
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email: e.target.value });
    }

    handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        console.log("Email:", this.state.email);
    }

    render() {
        return (
            <>
                <form>
                    <h1>Form</h1>
                    <label>Email</label><hr />
                    <input
                        type="text"
                        placeholder="123@example.com"
                        onChange={this.handleChange}
                    />
                    <button type="submit" onClick={this.handleClick}>Submit</button>
                </form>
            </>
        )
    }
}
