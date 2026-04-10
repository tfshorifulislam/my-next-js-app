

const CommentsPage =async () => {
    const res =await fetch ('https://jsonplaceholder.typicode.com/comments');
    const data = await res.json()
    return (
        <div className="grid grid-cols-4 w-11/12 mx-auto gap-10">
            {
                data.map((item) => <div className="border space-y-10 border-amber-500 p-5 rounded-2xl " key={item.id}>
                    <p>{item.name}</p>
                    <p>{item.body}</p>
                    <p>{item.email}</p>
                    <p>{item.id}</p>
                    <p>{item.postId}</p>
                </div>)
            }
        </div>
    );
};

export default CommentsPage;