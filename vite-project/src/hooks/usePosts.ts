

export interface Post{
    id: number,
    title: string,
    body: string,
    userId: number,
    tags: string,
    reactions: {
        likes:number,
        comments:string,
    }
}

// interface PostResponse{
//     posts: Post[],
//     total: number,
//     skip: number,
//     limit: number,
// }