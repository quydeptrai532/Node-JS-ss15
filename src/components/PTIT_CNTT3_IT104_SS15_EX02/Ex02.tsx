import React, { Component } from 'react'
type state = {
    tempColor: string;
    color: string
}
export default class Ex02 extends Component<object, state> {
    constructor(props: object) {
        super(props)
        this.state = {
            color: "#812525ff",
            tempColor: "",
        }
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ tempColor: e.target.value })
    }
    handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        this.setState({
            color: this.state.tempColor,
        })
    }
    render() {
        return (
            <>
                <form action="">
                    <h1>Color: {this.state.color}</h1>
                    <label htmlFor="">Màu sắc</label><br />
                    <input type="color" onChange={this.handleChange} /> <br />
                    <button onClick={this.handleClick}>Submit</button>
                </form>
            </>
        )
    }
}
