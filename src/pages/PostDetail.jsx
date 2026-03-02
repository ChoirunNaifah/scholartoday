import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => {
        setPost(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (loading) return (
    <div className="text-center py-20 text-navy-primary font-bold">Memuat Detail...</div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-card-entry">
      <Link to="/" className="group inline-flex items-center text-maroon-primary mb-8 font-semibold">
        <span className="mr-2 group-hover:-translate-x-1.5 transition-transform">←</span>
        Kembali ke Daftar Postingan
      </Link>
      
      <article className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-xl border border-gray-100">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-4xl font-poppins font-black text-navy-dark capitalize leading-tight">
            {post.title}
          </h1>
          <span className="bg-maroon-primary/10 text-maroon-primary font-black px-4 py-2 rounded-xl text-sm whitespace-nowrap">
            POST #{post.id}
          </span>
        </header>
        
        <p className="text-gray-700 text-xl leading-relaxed font-inter">
          {post.body}
        </p>
      </article>
    </div>
  );
};

export default PostDetail;