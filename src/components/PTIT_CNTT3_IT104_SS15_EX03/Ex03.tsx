import React, { Component } from 'react'
type state = {
    date: string
    tempDate: string
}
export default class Ex03 extends Component<object, state> {
    constructor(props: object) {
        super(props)
        this.state = {
            date: "",
            tempDate: ""
        }
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ tempDate: e.target.value })
    }
    handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        this.setState({ date: this.state.tempDate })
    }
    render() {
        return (
            <>
                <form action="">
                    <h1>Ngày sinh:{this.state.date}</h1>
                    <input type="date" onChange={this.handleChange} /> <br />
                    <button onClick={this.handleClick}>Submit</button>
                </form>
            </>
        )
    }
}
