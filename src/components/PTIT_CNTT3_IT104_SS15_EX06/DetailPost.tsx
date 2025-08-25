import React from "react";

type DetailPostProps = {
    id: number;
    title: string;
    content: string;
    author: string;
};

export default function DetailPost({ id, title, content, author }: DetailPostProps) {
    return (
        <div style={{ border: "1px solid #ccc", margin: "8px", padding: "8px" }}>
            <h2>{title}</h2>
            <p>{content}</p>
            <small>
                {id} - {author}
            </small>
        </div>
    );
}
