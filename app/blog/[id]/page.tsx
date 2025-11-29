// app/blog/[id]/page.tsx
import Link from "next/link";

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

// Params type ကို Promise အဖြစ် ပြောင်းရပါမယ်
type Props = {
  params: Promise<{ id: string }>
}


export default async function BlogDetail({ params }: Props) {
  // ဒီနေရာမှာ await အရင်လုပ်ပြီးမှ id ကို ယူရပါမယ်
  const { id } = await params; 
  
  const post = await getPost(id);

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
      <Link href="/" className="text-sm text-gray-500 mb-4 inline-block hover:underline">
        &larr; Back to Home
      </Link>
      
      <h1 className="text-3xl font-bold mb-4 text-gray-800">{post.title}</h1>
      <div className="text-gray-600 leading-relaxed">
        {post.body}
      </div>
      
      {/* ID ကို စမ်းကြည့်ချင်ရင် */}
      <p className="mt-4 text-xs text-gray-400">Post ID: {id}</p>
    </div>
  );
}