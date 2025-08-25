import React, { Component } from "react";

type State = {
    count: number;
};

export default class Counter extends Component<object, State> {
    private timer?: number;

    constructor(props: object) {
        super(props);
        this.state = {
            count: 0,
        };
    }

    componentDidMount() {
        this.timer = window.setInterval(() => {
            this.setState((prevState) => ({
                count: prevState.count === 10 ? 0 : prevState.count + 1,
            }));
        }, 1000);
    }

    componentWillUnmount() {
        if (this.timer) {
            clearInterval(this.timer);
        }
    }

    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2>
            </div>
        );
    }
}
