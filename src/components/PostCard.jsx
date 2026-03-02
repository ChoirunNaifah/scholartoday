import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <Link 
      to={`/post/${post.id}`}
      className="group bg-white/70 backdrop-blur-md border border-white/30 p-7 rounded-3xl shadow-lg 
                 hover:shadow-2xl hover:bg-white/90 hover:-translate-y-2 hover:border-maroon-primary/20
                 transition-all duration-300 ease-in-out flex flex-col h-full animate-card-entry"
    >
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="text-navy-primary font-inter font-extrabold text-xs uppercase tracking-widest bg-navy-primary/10 px-3 py-1.5 rounded-full">
            ScholarPost #{post.id}
          </span>
          <span className="text-gray-400 text-xs font-mono">User ID: {post.userId}</span>
        </div>
        <h2 className="text-2xl font-poppins font-extrabold mb-3 text-navy-dark leading-snug group-hover:text-maroon-primary transition-colors capitalize line-clamp-2">
          {post.title}
        </h2>
        <p className="text-gray-700 leading-relaxed text-sm line-clamp-3">
          {post.body}
        </p>
      </div>
      
      <div className="mt-7 flex items-center justify-end text-maroon-primary font-inter font-bold text-sm">
        Detail Selengkapnya 
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1.5 group-hover:ml-2.5 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>
    </Link>
  );
};

export default PostCard;