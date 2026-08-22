import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Users, 
  Sparkles, 
  MapPin, 
  MessageSquare, 
  Send, 
  Plus, 
  Image as ImageIcon, 
  CheckCircle2, 
  Share2, 
  ShieldCheck, 
  Flame, 
  Zap, 
  Heart 
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export const CommunityFeed: React.FC = () => {
  const { 
    communityPosts, 
    addCommunityPost, 
    togglePostReaction, 
    addPostComment, 
    user, 
    setActiveTab 
  } = useEcoStore();

  const [newPostContent, setNewPostContent] = useState('');
  const [newPostLocation, setNewPostLocation] = useState('Surat, India');
  const [newPostImpact, setNewPostImpact] = useState('18 KG Recycled');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [filterCategory, setFilterCategory] = useState<'all' | 'verified' | 'nearby'>('all');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    addCommunityPost(
      newPostContent,
      ['https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop&q=80'],
      newPostLocation,
      newPostImpact ? { type: 'Action Impact', value: newPostImpact } : undefined
    );

    setNewPostContent('');
  };

  const handleSendComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    addPostComment(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            <Users className="w-3.5 h-3.5" />
            <span>COMMUNITY RESTORATION FEED</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Guardian Action Network
          </h2>
          <p className="text-sm text-slate-400">
            Real stories, verified field cleanups, and collective civic stewardship from around the globe.
          </p>
        </div>

        {/* Create Post Card */}
        <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 bg-slate-950/90 shadow-2xl mb-8">
          <form onSubmit={handleCreatePost} className="space-y-4">
            <div className="flex items-start gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-xl object-cover ring-1 ring-emerald-400 shrink-0"
              />
              <div className="flex-1">
                <textarea
                  rows={3}
                  placeholder="Share today's field cleanup, tree planting, or verified eco achievement..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full bg-slate-900/90 border border-white/10 rounded-2xl p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono">
                <input
                  type="text"
                  placeholder="Location (e.g. Tapi Weir)"
                  value={newPostLocation}
                  onChange={(e) => setNewPostLocation(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-white text-xs"
                />
                <input
                  type="text"
                  placeholder="Impact (e.g. 24 KG Recycled)"
                  value={newPostImpact}
                  onChange={(e) => setNewPostImpact(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-emerald-400 font-bold text-xs"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>POST ACTION (+100 PTS)</span>
              </button>
            </div>
          </form>
        </div>

        {/* Posts Stream */}
        <div className="space-y-6">
          {communityPosts.map((post) => (
            <div
              key={post.id}
              className="glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/80 shadow-xl space-y-4"
            >
              {/* Author & Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-11 h-11 rounded-2xl object-cover border border-emerald-500/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white font-heading">{post.author.name}</h4>
                      <span className="text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded">
                        LVL {post.author.guardianLevel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mt-0.5">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      <span>{post.location}</span>
                      <span>•</span>
                      <span>{post.timestamp}</span>
                    </div>
                  </div>
                </div>

                {post.impactHighlight && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                    {post.impactHighlight.value}
                  </span>
                )}
              </div>

              {/* Content text */}
              <p className="text-sm text-slate-200 leading-relaxed font-sans">
                {post.content}
              </p>

              {/* Images Grid */}
              {post.images && post.images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl overflow-hidden">
                  {post.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt="Action evidence"
                      className="w-full h-52 object-cover rounded-xl border border-white/10"
                    />
                  ))}
                </div>
              )}

              {/* Reactions Bar */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-xs font-mono">
                <button
                  onClick={() => togglePostReaction(post.id, 'respect')}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                    post.userReactions.respect
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  <span>🌱 Respect</span>
                  <span className="font-bold">{post.reactions.respect}</span>
                </button>

                <button
                  onClick={() => togglePostReaction(post.id, 'rapid')}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                    post.userReactions.rapid
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  <span>⚡ Rapid Action</span>
                  <span className="font-bold">{post.reactions.rapid}</span>
                </button>

                <button
                  onClick={() => togglePostReaction(post.id, 'inspire')}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                    post.userReactions.inspire
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  <span>💚 Inspired</span>
                  <span className="font-bold">{post.reactions.inspire}</span>
                </button>

                <button
                  onClick={() => togglePostReaction(post.id, 'verify')}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                    post.userReactions.verify
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                  }`}
                >
                  <span>🔬 Verified</span>
                  <span className="font-bold">{post.reactions.verify}</span>
                </button>
              </div>

              {/* Comments Section */}
              {post.comments.length > 0 && (
                <div className="space-y-2 pt-2">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-2.5 text-xs">
                      <img
                        src={comment.author.avatar}
                        alt={comment.author.name}
                        className="w-7 h-7 rounded-lg object-cover ring-1 ring-white/10"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white font-heading">{comment.author.name}</span>
                          <span className="text-[10px] font-mono text-slate-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-slate-300 mt-0.5">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Input */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Write an encouraging reply or ask for details..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendComment(post.id);
                  }}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
                />
                <button
                  onClick={() => handleSendComment(post.id)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
