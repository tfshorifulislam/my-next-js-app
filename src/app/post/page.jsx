
const PostsPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/photos');
    const data = await res.json();
    return (
        <div>
            <div className="grid grid-cols-4 gap-10 w-11/12 mx-auto">
                {
                    data.map((item) => <div className="rounded-2xl border border-amber-300 p-5" key={item.id}>
                        <p>{item.title}</p>
                        <p>{item.url}</p>
                        
                    </div>)
                }
            </div>
        </div>
    );
};

export default PostsPage;