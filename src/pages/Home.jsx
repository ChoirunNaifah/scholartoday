import { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from '../components/PostCard';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center py-20 text-navy-primary font-poppins font-bold">
      Memuat Postingan...
    </div>
  );

  return (
    <div className="animate-card-entry">
      <section className="mb-14 text-center">
        <h1 className="text-5xl font-poppins font-black text-navy-dark tracking-tighter mb-4">
          Eksplorasi <span className="text-maroon-primary">Postingan</span>
        </h1>
        <p className="text-gray-600 text-lg font-medium max-w-2xl mx-auto">
          Temukan informasi terbaru dari ScholarToday.
        </p>
      </section>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Home;