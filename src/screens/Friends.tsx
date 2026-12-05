import { useState } from 'react'
import { Heart, MapPin, MessageSquare, Send, Share2, UserPlus, X } from 'lucide-react'
import { Avatar, Btn, Panel, PhotoFrame, ScreenHeader, SectionLabel, Sheet, friendAvatar, timeAgo } from '../components'
import { categoryName } from '../data'
import { go } from '../router'
import { outfitOf, useApp } from '../state'
import type { Post, State } from '../types'

function author(state: State, userId: string) {
  if (userId === 'me') return { name: 'You', avatar: <Avatar kind={state.companion.kind} outfit={outfitOf(state)} /> }
  const f = state.friends.find((x) => x.id === userId)
  return { name: f?.name ?? 'Friend', avatar: friendAvatar(f) }
}

function PostCard({ post, detail = false }: { post: Post; detail?: boolean }) {
  const { state, actions } = useApp()
  const a = author(state, post.userId)
  const liked = post.likes.includes('me')
  const caption = post.shareJournal || post.userId !== 'me' ? post.journal : undefined
  return (
    <article className="post">
      <div className="post-head">
        {a.avatar}
        <div>
          <div className="strong">{a.name}</div>
          <div className="tiny muted">
            {categoryName(post.category)} · {timeAgo(post.createdAt)}
          </div>
        </div>
      </div>
      <PhotoFrame src={post.photo} label={post.demoPhoto ? 'Demo photo' : undefined} onClick={detail ? undefined : () => go(`post/${post.id}`)} />
      <p className="strong">{post.questPrompt}</p>
      {caption && <p className="body">“{caption}”</p>}
      {post.place && (
        <p className="small muted place">
          <MapPin size={12} /> {post.place}
        </p>
      )}
      <div className="post-actions">
        <button className={`icon-count ${liked ? 'liked' : ''}`} onClick={() => actions.toggleLike(post.id)} aria-pressed={liked} aria-label="Like">
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} /> {post.likes.length}
        </button>
        <button className="icon-count" onClick={() => go(`post/${post.id}`)} aria-label="Comments">
          <MessageSquare size={18} /> {post.comments.length}
        </button>
      </div>
    </article>
  )
}

export function Friends() {
  const { state, actions } = useApp()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const requests = state.friends.filter((f) => f.status === 'request-in')
  const pending = state.friends.filter((f) => f.status === 'request-out')
  const visible = new Set(['me', ...state.friends.filter((f) => f.status === 'approved').map((f) => f.id)])
  const posts = state.posts.filter((p) => visible.has(p.userId) && Date.now() - p.createdAt < 7 * 86_400_000).sort((a, b) => b.createdAt - a.createdAt)

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/friends`
    try {
      if (navigator.share) await navigator.share({ title: 'Join my Tiny Nature Club', url })
      else {
        await navigator.clipboard.writeText(url)
        actions.toast('Invite link copied')
      }
    } catch {
      /* share sheet dismissed */
    }
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Friends"
        right={
          <button className="icon-btn" onClick={() => setAdding(true)} aria-label="Add a friend">
            <UserPlus size={20} />
          </button>
        }
      />
      <div className="screen-body stack">
        {requests.length > 0 && (
          <>
            <SectionLabel>Friend requests</SectionLabel>
            {requests.map((f) => (
              <Panel key={f.id} className="request-row">
                <span className="small">{f.name} wants to be friends</span>
                <button className="btn btn-primary btn-small" onClick={() => actions.approve(f.id)}>
                  Approve
                </button>
                <button className="icon-btn" onClick={() => actions.decline(f.id)} aria-label={`Decline ${f.name}`}>
                  <X size={18} />
                </button>
              </Panel>
            ))}
          </>
        )}
        {pending.length > 0 && <p className="tiny muted">Waiting for {pending.map((f) => f.name).join(', ')} to approve.</p>}

        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}

        <Panel tone="grey" className="caught-up">
          <span className="strong">You’re all caught up</span>
          <span className="small muted">That’s everything from the last 7 days. Time to go outside?</span>
        </Panel>
      </div>

      {adding && (
        <Sheet
          title="Add a friend"
          onClose={() => setAdding(false)}
          footer={
            <div className="stack-s">
              <Btn
                variant="primary"
                disabled={!name.trim()}
                onClick={() => {
                  actions.addFriend(name)
                  actions.toast(`Request sent to ${name.trim()}`)
                  setName('')
                  setAdding(false)
                }}
              >
                Send request
              </Btn>
              <Btn icon={<Share2 size={14} />} onClick={share}>
                Share invite link
              </Btn>
            </div>
          }
        >
          <label className="field-label" htmlFor="friend-name">
            Their name
          </label>
          <input id="friend-name" className="input" placeholder="Sam Ortiz" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          <p className="small muted">Friends must approve each request. There are no public profiles.</p>
        </Sheet>
      )}
    </div>
  )
}

export function PostDetail({ id }: { id: string }) {
  const { state, actions } = useApp()
  const [text, setText] = useState('')
  const post = state.posts.find((p) => p.id === id)
  if (!post) {
    return (
      <div className="screen">
        <ScreenHeader title="Post" onBack />
        <div className="screen-body">
          <p className="body">This post isn’t here any more.</p>
        </div>
      </div>
    )
  }
  return (
    <div className="screen">
      <ScreenHeader title="Post" onBack />
      <div className="screen-body stack">
        <PostCard post={post} detail />
        {post.comments.map((c) => {
          const a = author(state, c.userId)
          return (
            <div key={c.id} className="comment">
              {a.avatar}
              <div>
                <span className="strong small">{a.name}</span> <span className="tiny muted">{timeAgo(c.createdAt)}</span>
                <p className="small">{c.text}</p>
              </div>
            </div>
          )
        })}
      </div>
      <form
        className="screen-footer comment-bar"
        onSubmit={(e) => {
          e.preventDefault()
          actions.comment(post.id, text)
          setText('')
        }}
      >
        <input className="input" placeholder="Add a comment" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="icon-btn send" type="submit" aria-label="Send" disabled={!text.trim()}>
          <Send size={20} />
        </button>
      </form>
    </div>
  )
}
