import { supabase, isSupabaseConfigured } from './supabase';

/**
 * Optional Postgres persistence. The app always works from local demo data;
 * when Supabase is configured these calls mirror the important actions into
 * Postgres so the same UI can run against a real project.
 *
 * Run supabase/schema.sql first — it creates the tables and RLS policies
 * these queries expect.
 */

const enabled = () => Boolean(isSupabaseConfigured && supabase);

function warn(label, error) {
  if (error) console.warn(`[GridUp] ${label} failed:`, error.message);
}

export async function ensureProfile(user) {
  if (!enabled() || !user) return null;
  const meta = user.user_metadata || {};
  const profile = {
    id: user.id,
    name: meta.name || (user.email || 'GridUp member').split('@')[0],
    username: meta.username || (user.email || 'member').split('@')[0],
  };
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile, { onConflict: 'id' })
    .select()
    .maybeSingle();
  warn('ensureProfile', error);
  return data;
}

export async function fetchRemotePosts() {
  if (!enabled()) return [];
  const { data, error } = await supabase
    .from('posts')
    .select('*, author:profiles!posts_author_id_fkey(id, name, username, university)')
    .order('created_at', { ascending: false })
    .limit(40);
  if (error) {
    warn('fetchRemotePosts', error);
    return [];
  }
  return (data || []).map((row) => ({
    id: row.id,
    authorId: row.author_id,
    author: row.author,
    kind: row.media_type === 'video' ? 'video' : row.media_url ? 'photo' : 'tip',
    image: row.media_type === 'image' ? row.media_url : undefined,
    videoUrl: row.media_type === 'video' ? row.media_url : undefined,
    caption: row.caption || '',
    challengeId: row.challenge_id || null,
    tags: row.tags || [],
    stats: { likes: 0, comments: 0, shares: 0 },
    createdAt: row.created_at,
    remote: true,
  }));
}

export async function insertRemotePost({ authorId, caption, mediaUrl, mediaType, challengeId, tags }) {
  if (!enabled()) return null;
  const { data, error } = await supabase
    .from('posts')
    .insert({
      author_id: authorId,
      caption,
      media_url: mediaUrl,
      media_type: mediaType,
      challenge_id: challengeId,
      tags,
    })
    .select()
    .maybeSingle();
  warn('insertRemotePost', error);
  return data;
}

export async function remoteLike(postId, userId, liked) {
  if (!enabled()) return;
  const query = liked
    ? supabase.from('post_likes').insert({ post_id: postId, user_id: userId })
    : supabase.from('post_likes').delete().eq('post_id', postId).eq('user_id', userId);
  const { error } = await query;
  warn('remoteLike', error);
}

export async function remoteComment(postId, userId, body) {
  if (!enabled()) return null;
  const { data, error } = await supabase
    .from('comments')
    .insert({ post_id: postId, author_id: userId, body })
    .select()
    .maybeSingle();
  warn('remoteComment', error);
  return data;
}

export async function remoteFollow(followerId, followingId, following) {
  if (!enabled()) return;
  const query = following
    ? supabase.from('follows').insert({ follower_id: followerId, following_id: followingId })
    : supabase
        .from('follows')
        .delete()
        .eq('follower_id', followerId)
        .eq('following_id', followingId);
  const { error } = await query;
  warn('remoteFollow', error);
}

export async function remoteCompletion(userId, challengeId, points, caption, proofUrl) {
  if (!enabled()) return null;
  const { data, error } = await supabase
    .from('challenge_completions')
    .upsert(
      {
        user_id: userId,
        challenge_id: challengeId,
        points,
        caption,
        proof_url: proofUrl,
      },
      { onConflict: 'user_id,challenge_id' }
    )
    .select()
    .maybeSingle();
  warn('remoteCompletion', error);
  return data;
}
