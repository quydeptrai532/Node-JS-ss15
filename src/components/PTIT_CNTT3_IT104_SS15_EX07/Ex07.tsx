import React, { Component } from "react";

type State = {
    time: string;
};

export default class Clock extends Component<object, State> {
    private timer?: number;

    constructor(props: object) {
        super(props);
        this.state = { time: new Date().toLocaleTimeString() };
    }

    componentDidMount() {
        this.timer = window.setInterval(() => {
            this.setState({ time: new Date().toLocaleTimeString() });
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
                <h2>Thời gian hiện tại: {this.state.time}</h2>
            </div>
        );
    }
}
