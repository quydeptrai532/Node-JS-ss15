import React, { Component } from "react";

type Student = {
    id: string;
    name: string;
    email: string;
    dob: string; // ngày sinh (ISO string)
    blocked: boolean;
};

type State = {
    students: Student[];
    showForm: boolean;
    newStudent: {
        id: string;
        name: string;
        email: string;
        dob: string;
    };
    error: string;
    success: string;
    showModal: boolean;
    modalAction: "delete" | "block" | null;
    targetStudent: Student | null;
    currentPage: number;
};

export default class Ex10 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            students: [],
            showForm: false,
            newStudent: { id: "", name: "", email: "", dob: "" },
            error: "",
            success: "",
            showModal: false,
            modalAction: null,
            targetStudent: null,
            currentPage: 1,
        };
    }

    componentDidMount() {
        const stored = localStorage.getItem("students");
        if (stored) {
            this.setState({ students: JSON.parse(stored) });
        }
    }

    saveToStorage = (students: Student[]) => {
        localStorage.setItem("students", JSON.stringify(students));
    };

    // mở form thêm mới
    toggleForm = () => {
        this.setState({
            showForm: !this.state.showForm,
            newStudent: { id: "", name: "", email: "", dob: "" },
            error: "",
            success: "",
        });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            newStudent: { ...this.state.newStudent, [e.target.name]: e.target.value },
        });
    };

    validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    handleAdd = () => {
        const { id, name, email, dob } = this.state.newStudent;
        if (!id || !name || !email) {
            this.setState({ error: "Mã SV, Tên, Email không được để trống" });
            return;
        }
        if (this.state.students.some((s) => s.id === id)) {
            this.setState({ error: "Mã SV đã tồn tại" });
            return;
        }
        if (this.state.students.some((s) => s.email === email)) {
            this.setState({ error: "Email đã tồn tại" });
            return;
        }
        if (!this.validateEmail(email)) {
            this.setState({ error: "Email không hợp lệ" });
            return;
        }

        const newStudent: Student = {
            id,
            name,
            email,
            dob,
            blocked: false,
        };
        const updated = [...this.state.students, newStudent];
        this.setState({
            students: updated,
            showForm: false,
            error: "",
            success: "Thêm tài khoản thành công",
        });
        this.saveToStorage(updated);
    };

    // modal xác nhận
    openModal = (student: Student, action: "delete" | "block") => {
        this.setState({ showModal: true, targetStudent: student, modalAction: action });
    };

    closeModal = () => {
        this.setState({ showModal: false, targetStudent: null, modalAction: null });
    };

    confirmAction = () => {
        const { modalAction, targetStudent } = this.state;
        if (!targetStudent || !modalAction) return;

        if (modalAction === "delete") {
            const updated = this.state.students.filter((s) => s.id !== targetStudent.id);
            this.setState({ students: updated });
            this.saveToStorage(updated);
        } else if (modalAction === "block") {
            const updated = this.state.students.map((s) =>
                s.id === targetStudent.id ? { ...s, blocked: !s.blocked } : s
            );
            this.setState({ students: updated });
            this.saveToStorage(updated);
        }

        this.closeModal();
    };

    formatDate = (iso: string) => {
        if (!iso) return "";
        const d = new Date(iso);
        return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
            .toString()
            .padStart(2, "0")}/${d.getFullYear()}`;
    };

    // phân trang
    changePage = (page: number) => {
        this.setState({ currentPage: page });
    };

    render() {
        const { students, showForm, newStudent, error, success, showModal, modalAction, targetStudent, currentPage } =
            this.state;

        const perPage = 5;
        const totalPages = Math.ceil(students.length / perPage) || 1;
        const start = (currentPage - 1) * perPage;
        const pageStudents = students.slice(start, start + perPage);

        return (
            <div style={{ padding: "20px" }}>
                <h2>Quản lý sinh viên</h2>

                <button onClick={this.toggleForm}>
                    {showForm ? "Đóng form" : "Thêm mới sinh viên"}
                </button>

                {showForm && (
                    <div style={{ marginTop: "10px", border: "1px solid #ccc", padding: "10px" }}>
                        <h3>Form thêm mới sinh viên</h3>
                        <input
                            type="text"
                            name="id"
                            placeholder="Mã SV"
                            value={newStudent.id}
                            onChange={this.handleChange}
                        />
                        <input
                            type="text"
                            name="name"
                            placeholder="Tên SV"
                            value={newStudent.name}
                            onChange={this.handleChange}
                        />
                        <input
                            type="text"
                            name="email"
                            placeholder="Email"
                            value={newStudent.email}
                            onChange={this.handleChange}
                        />
                        <input
                            type="date"
                            name="dob"
                            value={newStudent.dob}
                            onChange={this.handleChange}
                        />
                        <button onClick={this.handleAdd}>Thêm mới</button>
                        {error && <p style={{ color: "red" }}>{error}</p>}
                    </div>
                )}

                {success && <p style={{ color: "green" }}>{success}</p>}

                <table border={1} cellPadding={5} style={{ marginTop: "20px", width: "100%" }}>
                    <thead>
                        <tr>
                            <th>Mã SV</th>
                            <th>Tên</th>
                            <th>Email</th>
                            <th>Ngày sinh</th>
                            <th>Trạng thái</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pageStudents.map((s) => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>{this.formatDate(s.dob)}</td>
                                <td>{s.blocked ? "Đã chặn" : "Hoạt động"}</td>
                                <td>
                                    <button onClick={() => this.openModal(s, "block")}>
                                        {s.blocked ? "Bỏ chặn" : "Chặn"}
                                    </button>
                                    <button onClick={() => this.openModal(s, "delete")}>Xóa</button>
                                </td>
                            </tr>
                        ))}
                        {pageStudents.length === 0 && (
                            <tr>
                                <td colSpan={6}>Không có dữ liệu</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* phân trang */}
                <div style={{ marginTop: "10px" }}>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            disabled={currentPage === i + 1}
                            onClick={() => this.changePage(i + 1)}
                            style={{ marginRight: "5px" }}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>

                {/* modal xác nhận */}
                {showModal && targetStudent && (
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
                            <p>
                                Bạn có chắc muốn{" "}
                                {modalAction === "delete"
                                    ? "xóa"
                                    : targetStudent.blocked
                                        ? "bỏ chặn"
                                        : "chặn"}{" "}
                                sinh viên {targetStudent.name}?
                            </p>
                            <button onClick={this.confirmAction}>Xác nhận</button>
                            <button onClick={this.closeModal}>Hủy</button>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}
