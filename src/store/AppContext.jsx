import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { posts as seedPosts, seedComments } from '../data/posts';
import { notificationsSeed, badgeStatus, badges } from '../data/gamification';
import { challengesById } from '../data/challenges';
import { CURRENT_USER_ID, usersById, getUser } from '../data/users';
import { uid, shareContent } from '../lib/utils';
import {
  isSupabaseConfigured,
  supabase,
  uploadMedia,
  signInWithPassword,
  signUpWithPassword,
  signOut as sbSignOut,
} from '../lib/supabase';
import {
  ensureProfile,
  fetchRemotePosts,
  insertRemotePost,
  remoteLike,
  remoteComment,
  remoteFollow,
  remoteCompletion,
} from '../lib/supabaseRepo';

const AppContext = createContext(null);
const STORAGE_KEY = 'gridup.state.v1';
const AUTH_KEY = 'gridup.authed.v1';

const seedState = {
  posts: seedPosts,
  comments: seedComments,
  likes: ['p_campus', 'p_habit', 'p_tip_peak'],
  videoLikes: ['v_campus'],
  follows: ['u_leo', 'u_maya', 'u_sofia'],
  completed: ['standby-detective', 'follow-the-sun', 'teach-someone'],
  points: 1240,
  notifications: notificationsSeed,
  profile: {
    name: 'Yasmine Haddad',
    username: 'yasmine.h',
    bio: 'Engineering student · trying to make my flat a little smarter every week. Currently chasing vampire devices.',
    university: 'Université de Tunis El Manar',
    location: 'Tunis, Tunisia',
  },
};

function hydrate() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.posts)) return null;
    return {
      ...seedState,
      ...parsed,
      posts: parsed.posts.map((post) => {
        const next = { ...post };
        if (typeof next.image === 'string' && next.image.startsWith('blob:')) {
          next.image = null;
          next.mediaLost = true;
        }
        if (typeof next.videoUrl === 'string' && next.videoUrl.startsWith('blob:')) {
          next.videoUrl = null;
          next.mediaLost = true;
        }
        return next;
      }),
    };
  } catch (err) {
    console.warn('[GridUp] Could not restore saved state', err);
    return null;
  }
}

export function AppProvider({ children }) {
  const initial = useMemo(() => hydrate() || seedState, []);
  const [posts, setPosts] = useState(initial.posts);
  const [comments, setComments] = useState(initial.comments || {});
  const [likes, setLikes] = useState(initial.likes || []);
  const [videoLikes, setVideoLikes] = useState(initial.videoLikes || []);
  const [follows, setFollows] = useState(initial.follows || []);
  const [completed, setCompleted] = useState(initial.completed || []);
  const [points, setPoints] = useState(initial.points ?? seedState.points);
  const [notifications, setNotifications] = useState(initial.notifications || notificationsSeed);
  const [profile, setProfile] = useState(initial.profile || seedState.profile);
  const [toasts, setToasts] = useState([]);

  const [authed, setAuthed] = useState(() => localStorage.getItem(AUTH_KEY) === '1');
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [session, setSession] = useState(null);
  const [remoteNote, setRemoteNote] = useState('');

  const toastTimers = useRef([]);
  const remoteLoadedRef = useRef(false);

  /* ---------------------------------------------------------------- toasts */
  const toast = useCallback((message, tone = 'default') => {
    const id = uid('toast');
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
    toastTimers.current.push(timer);
  }, []);

  useEffect(() => () => toastTimers.current.forEach(clearTimeout), []);

  /* ----------------------------------------------------------- persistence */
  useEffect(() => {
    const payload = { posts, comments, likes, videoLikes, follows, completed, points, notifications, profile };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('[GridUp] Could not save state', err);
    }
  }, [posts, comments, likes, videoLikes, follows, completed, points, notifications, profile]);

  /* ------------------------------------------------------------------ auth */
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthed(localStorage.getItem(AUTH_KEY) === '1');
      setAuthReady(true);
      return undefined;
    }
    let mounted = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        setSession(data.session || null);
        if (data.session) {
          setAuthed(true);
          ensureProfile(data.session.user);
        }
        setAuthReady(true);
      })
      .catch(() => setAuthReady(true));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
      if (nextSession) setAuthed(true);
    });
    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    if (!session || remoteLoadedRef.current) return;
    remoteLoadedRef.current = true;
    fetchRemotePosts()
      .then((rows) => {
        if (!rows.length) return;
        setRemoteNote(`Loaded ${rows.length} post${rows.length === 1 ? '' : 's'} from Supabase.`);
        setPosts((prev) => {
          const localIds = new Set(prev.map((p) => p.id));
          const fresh = rows
            .filter((row) => !localIds.has(row.id))
            .map((row) => ({ ...row, stats: { likes: 0, comments: 0, shares: 0 } }));
          return [...fresh, ...prev];
        });
      })
      .catch((err) => console.warn('[GridUp] Remote feed unavailable', err));
  }, [session]);

  const remoteUserId = session?.user?.id || null;

  /* --------------------------------------------------------------- actions */
  const currentUser = useMemo(
    () => ({
      ...getUser(CURRENT_USER_ID),
      ...profile,
      points,
      id: CURRENT_USER_ID,
    }),
    [profile, points]
  );

  const toggleLike = useCallback(
    (postId) => {
      const wasLiked = likes.includes(postId);
      setLikes((prev) => (wasLiked ? prev.filter((id) => id !== postId) : [...prev, postId]));
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                stats: {
                  ...post.stats,
                  likes: Math.max(0, (post.stats?.likes || 0) + (wasLiked ? -1 : 1)),
                },
              }
            : post
        )
      );
      if (remoteUserId) remoteLike(postId, remoteUserId, !wasLiked);
    },
    [likes, remoteUserId]
  );

  const toggleVideoLike = useCallback((videoId) => {
    setVideoLikes((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]
    );
  }, []);

  const addComment = useCallback(
    (postId, text) => {
      const clean = text.trim();
      if (!clean) return;
      const comment = {
        id: uid('c'),
        userId: CURRENT_USER_ID,
        text: clean,
        createdAt: new Date().toISOString(),
        likes: 0,
      };
      setComments((prev) => ({ ...prev, [postId]: [...(prev[postId] || []), comment] }));
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? { ...post, stats: { ...post.stats, comments: (post.stats?.comments || 0) + 1 } }
            : post
        )
      );
      if (remoteUserId) remoteComment(postId, remoteUserId, clean);
      return comment;
    },
    [remoteUserId]
  );

  const toggleFollow = useCallback(
    (userId) => {
      if (userId === CURRENT_USER_ID) return;
      const wasFollowing = follows.includes(userId);
      setFollows((prev) =>
        wasFollowing ? prev.filter((id) => id !== userId) : [...prev, userId]
      );
      if (remoteUserId) remoteFollow(remoteUserId, userId, !wasFollowing);
      const person = usersById[userId];
      toast(
        wasFollowing
          ? `Unfollowed @${person?.username || 'user'}`
          : `Following @${person?.username || 'user'}`,
        wasFollowing ? 'muted' : 'success'
      );
    },
    [follows, remoteUserId, toast]
  );

  const share = useCallback(
    async (payload) => {
      const result = await shareContent(payload);
      if (result === 'copied') toast('Link copied to clipboard');
      else if (result === 'shared') toast('Shared');
      else if (result === 'failed') toast('Could not share — copy the link from the address bar', 'error');
      return result;
    },
    [toast]
  );

  const addNotification = useCallback((entry) => {
    setNotifications((prev) => [
      {
        id: uid('n'),
        time: 'now',
        read: false,
        ...entry,
      },
      ...prev,
    ]);
  }, []);

  const createPost = useCallback(
    async ({ caption, file, mediaType, challengeId = null, tags = [], onDone }) => {
      let mediaUrl = null;
      if (file) {
        if (isSupabaseConfigured && remoteUserId) {
          try {
            mediaUrl = await uploadMedia(file, remoteUserId);
          } catch (err) {
            console.warn('[GridUp] Upload failed, keeping a local preview', err);
            toast('Upload to Supabase failed — showing a local preview instead.', 'error');
            mediaUrl = URL.createObjectURL(file);
          }
        } else {
          mediaUrl = URL.createObjectURL(file);
        }
      }

      const post = {
        id: uid('post'),
        authorId: CURRENT_USER_ID,
        kind: mediaType === 'video' ? 'video' : mediaType === 'image' ? 'photo' : 'tip',
        image: mediaType === 'image' ? mediaUrl : undefined,
        videoUrl: mediaType === 'video' ? mediaUrl : undefined,
        caption,
        challengeId,
        tags,
        stats: { likes: 0, comments: 0, shares: 0 },
        createdAt: new Date().toISOString(),
        local: true,
        tipTitle: mediaType === 'tip' ? 'From the GridUp community' : undefined,
        tipBody: mediaType === 'tip' ? caption : undefined,
      };

      setPosts((prev) => [post, ...prev]);
      toast('Posted to your feed', 'success');

      if (remoteUserId && isSupabaseConfigured) {
        insertRemotePost({
          authorId: remoteUserId,
          caption,
          mediaUrl,
          mediaType: mediaType || null,
          challengeId,
          tags,
        });
      }
      if (onDone) onDone(post);
      return post;
    },
    [remoteUserId, toast]
  );

  const completeChallenge = useCallback(
    (challengeId, { caption = '', proofUrl = '', shareToFeed = false, mediaType = null } = {}) => {
      const challenge = challengesById[challengeId];
      if (!challenge) return { ok: false };
      if (completed.includes(challengeId)) {
        toast('You already completed this challenge.', 'muted');
        return { ok: false, already: true };
      }

      const newlyEarned = badges.filter(
        (badge) => !badgeStatus(badge.id, completed) && badgeStatus(badge.id, [...completed, challengeId])
      );
      const willShare = Boolean(shareToFeed && caption.trim());
      const shareBonus = willShare ? 25 : 0;

      setCompleted((prev) => [...prev, challengeId]);
      setPoints((prev) => prev + challenge.points + shareBonus);

      addNotification({
        type: 'challenge',
        text: `Challenge complete: ${challenge.title}. +${challenge.points} points${
          shareBonus ? `, plus ${shareBonus} for sharing your story` : ''
        }.`,
      });
      newlyEarned.forEach((badge) =>
        addNotification({
          type: 'reward',
          text: `Badge unlocked: ${badge.name}. ${badge.description}`,
        })
      );

      if (willShare) {
        const post = {
          id: uid('post'),
          authorId: CURRENT_USER_ID,
          kind: mediaType === 'video' ? 'video' : mediaType === 'image' ? 'photo' : 'tip',
          image: mediaType === 'image' ? proofUrl : undefined,
          videoUrl: mediaType === 'video' ? proofUrl : undefined,
          caption: caption.trim(),
          challengeId,
          tags: [`#${challenge.title.replace(/[^A-Za-z0-9]/g, '')}`, '#GridUpChallenge'],
          stats: { likes: 0, comments: 0, shares: 0 },
          createdAt: new Date().toISOString(),
          local: true,
          tipTitle: mediaType ? undefined : `Completed: ${challenge.title}`,
          tipBody: mediaType ? undefined : caption.trim(),
        };
        setPosts((prev) => [post, ...prev]);
      }

      if (remoteUserId) {
        remoteCompletion(remoteUserId, challengeId, challenge.points, caption, proofUrl);
      }

      toast(
        `+${challenge.points + shareBonus} points · ${challenge.title} complete`,
        'success'
      );
      return { ok: true, points: challenge.points + shareBonus, badges: newlyEarned };
    },
    [completed, addNotification, remoteUserId, toast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const updateProfile = useCallback(
    (patch) => {
      setProfile((prev) => ({ ...prev, ...patch }));
      toast('Profile updated', 'success');
    },
    [toast]
  );

  const loginDemo = useCallback(() => {
    localStorage.setItem(AUTH_KEY, '1');
    setAuthed(true);
  }, []);

  const login = useCallback(
    async (email, password) => {
      const data = await signInWithPassword(email, password);
      localStorage.setItem(AUTH_KEY, '1');
      setSession(data.session || null);
      setAuthed(true);
      if (data.user) ensureProfile(data.user);
      return data;
    },
    []
  );

  const register = useCallback(
    async (email, password, meta) => {
      const data = await signUpWithPassword(email, password, meta);
      localStorage.setItem(AUTH_KEY, '1');
      if (data.session) setSession(data.session);
      setAuthed(true);
      return data;
    },
    []
  );

  const logout = useCallback(async () => {
    localStorage.removeItem(AUTH_KEY);
    if (isSupabaseConfigured) {
      try {
        await sbSignOut();
      } catch (err) {
        console.warn('[GridUp] Sign out failed', err);
      }
    }
    setSession(null);
    setAuthed(false);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const value = useMemo(
    () => ({
      // content
      posts,
      comments,
      likes,
      videoLikes,
      follows,
      completed,
      points,
      notifications,
      unreadCount,
      profile,
      currentUser,
      toasts,
      // helpers
      isFollowing: (userId) => follows.includes(userId),
      isLiked: (postId) => likes.includes(postId),
      isVideoLiked: (videoId) => videoLikes.includes(videoId),
      followerCount: (user) => (user ? user.followers + (follows.includes(user.id) ? 1 : 0) : 0),
      // actions
      toggleLike,
      toggleVideoLike,
      addComment,
      toggleFollow,
      share,
      createPost,
      completeChallenge,
      markAllNotificationsRead,
      markNotificationRead,
      updateProfile,
      toast,
      // auth
      authed,
      authReady,
      session,
      isSupabaseConfigured,
      remoteNote,
      login,
      loginDemo,
      register,
      logout,
    }),
    [
      posts, comments, likes, videoLikes, follows, completed, points, notifications, unreadCount,
      profile, currentUser, toasts, toggleLike, toggleVideoLike, addComment, toggleFollow, share,
      createPost, completeChallenge, markAllNotificationsRead, markNotificationRead, updateProfile,
      toast, authed, authReady, session, remoteNote, login, loginDemo, register, logout,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
