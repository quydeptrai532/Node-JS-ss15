import React, { Component } from 'react'
import DetailPost from './DetailPost'
type Post = {
    id: number,
    title: string,
    content: string,
    author: string
}
type State = {
    posts: Post[];
}
let n: number = 0
export default class ListPost extends Component<object, State> {
    constructor(props: object) {
        super(props)
        this.state = {
            posts: [
                { id: ++n, title: "Tại sao nên học React", content: "Học ReactJS để đi làm", author: "Quý đz" },
                { id: ++n, title: "Props trong ReactJS", content: "Props giúp truyền dữ liệu từ component con xuống  component cha", author: "Quý đz" },
                { id: ++n, title: "State trong ReactJs là gì", content: "Học ReactJS để đi làm", author: "Quý đz" }
            ]
        }


    }
    render() {
        return (
            <>
                <h1>ListPost</h1>
                {this.state.posts.map((post) => (
                    <DetailPost key={post.id} id={post.id} title={post.title} content={post.content} author={post.author}></DetailPost>
                ))}
            </>
        )
    }
}
