import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, Send } from 'lucide-react';
import { addNewPost } from '../features/posts/postsSlice';
import { selectAllPlatforms } from '../features/platforms/platformsSlice';
import { getPlatformMeta } from '../utils/platformMeta';

const BODY_LIMIT = 200;

export default function PostForm() {
  const dispatch = useDispatch();
  const platforms = useSelector(selectAllPlatforms);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [platformId, setPlatformId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = title.trim() && body.trim() && platformId && !submitting;
  const selectedPlatform = platforms.find((p) => p.id === platformId);
  const dotColor = selectedPlatform
    ? (() => {
        const meta = getPlatformMeta(selectedPlatform.name);
        return meta.bg.startsWith('#') ? meta.bg : meta.color;
      })()
    : 'transparent';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      setSubmitting(true);
      // unwrap() lets us await the thunk and catch rejections here
      await dispatch(addNewPost({ title, body, platformId })).unwrap();
      setTitle('');
      setBody('');
      setPlatformId('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2>New Post</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={80}
      />
      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value.slice(0, BODY_LIMIT))}
      />
      <div className="char-count">{body.length}/{BODY_LIMIT}</div>
      <div className="platform-select-row">
        <span className="platform-dot" style={{ background: dotColor }} />
        <select value={platformId} onChange={(e) => setPlatformId(e.target.value)}>
          <option value="">Select platform…</option>
          {platforms.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="submit-btn" disabled={!canSubmit}>
        {submitting ? <Loader2 size={14} className="spin" /> : <Send size={14} />}
        {submitting ? 'Saving…' : 'Add Post'}
      </button>
    </form>
  );
}
