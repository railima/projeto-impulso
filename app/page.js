'use client';

import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({ title: '', body: ''});

  const buscarPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const data = await response.json();
    setPosts(data);
  };

  const criarPost = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        userId: 1
      })
    });
    const novoPost = await response.json();
    setPosts([ novoPost, ...posts ]);
    setFormData({ title: '', body: '' });
  };

  useEffect(() => {
    buscarPosts();
  }, []);

  if (loading) {
    return <h2 className="text-2xl font-bold mb-4">Os dados estão sendo carregados...</h2>
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Gerenciador de posts</h2>

      <div className="mb-6 p-4 bg-gray-100 rounded">
        <h3 className="text-lg font-semibold mg-3">
          Novo Post
        </h3>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Título</label>
          <input 
            type="text"
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            value={formData.title}
            placeholder="Digite o título do post"
            className="w-full px-3 py-2 border rounded border-gray-300"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Descrição</label>
          <input 
            type="text"
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            value={formData.body}
            placeholder="Digite o descrição do post"
            className="w-full px-3 py-2 border rounded border-gray-300"
          />
        </div>

        <div className="flex gap-2">
          <button className="px-4 py-2 rounded bg-blue-500 text-white" onClick={criarPost}>
            Criar
          </button>
        </div>
      </div>

      {posts.map(post => (
        <div className="space-y-3" key={post.id}>
          <h4 className="font-bold">{post.title}</h4>
          <p className="text-gray-600 mb-2">{post.body}</p>
        </div>
      ))}
    </div>
  );
}
