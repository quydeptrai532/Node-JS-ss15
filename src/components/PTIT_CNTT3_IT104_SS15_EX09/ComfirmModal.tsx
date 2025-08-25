import React, { Component } from "react";

type Props = {
    onConfirm: () => void;
    onCancel: () => void;
};

export default class ConfirmModal extends Component<Props> {
    render() {
        return (
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(0,0,0,0.5)",
                }}
            >
                <div
                    style={{
                        background: "#fff",
                        padding: "20px",
                        margin: "100px auto",
                        width: "300px",
                        textAlign: "center",
                    }}
                >
                    <p>Bạn có chắc chắn muốn xóa?</p>
                    <button onClick={this.props.onConfirm}>Xác nhận</button>
                    <button onClick={this.props.onCancel}>Hủy</button>
                </div>
            </div>
        );
    }
}
