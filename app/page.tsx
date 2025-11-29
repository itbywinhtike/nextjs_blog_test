// app/page.tsx
import Link from "next/link";

// Data fetching function
async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
 
  return res.json();
}



export default async function Home() {
  const posts = await getPosts(); // Server ပေါ်မှာတင် Data ယူလိုက်ပြီ

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Latest Posts</h1>
      
      <div className="grid gap-4">
        {posts.map((post: any) => (
          <div key={post.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4 line-clamp-2">{post.body}</p>
            
            {/* Dynamic Link to Detail Page */}
            <Link 
              href={`/blog/${post.id}`} 
              className="text-blue-500 hover:underline"
            >
              Read More &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}