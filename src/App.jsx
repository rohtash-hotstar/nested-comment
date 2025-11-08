import {useCallback, useState} from 'react'
import './App.css'
import AddComments from "./add-comments.jsx";
import CommentItem from "./comment-item.jsx";


function App() {
  const [activeUser, setActiveUser] = useState(1)
  const [commentData, setCommentData] = useState({})
  const [commentIds, setCommentIds] = useState([])
    const users = [{
        id: 1,
        name: "Alice"
    }, {
        id: 2,
        name: "Bob"
    },
        {
            id: 3,
            name: "Charlie"
        }]
  const getUserById = Object.fromEntries(users.map(user => [user.id, user]))


  const addComment = function(text) {
      //can be move to util helper common code
      const id = crypto.randomUUID()
      const commentObj = {
        id: id,
        text: text,
        replies: [],
        user_id: activeUser,
        created_at: Date.now(),
        updated_at: Date.now()
      }

    setCommentData( (prev) => {
      return {...prev, [commentObj.id]: commentObj}
    })
    setCommentIds ( (prev) => {
      return [...prev, id]
    })
  }

  const addReply = function(parentId, text) {
    const id = crypto.randomUUID()
    const commentObj = {
      id: id,
      text: text,
      replies: [],
      user_id: activeUser,
      created_at: Date.now(),
      updated_at: Date.now()
    }

    setCommentData( (prev) => {
      const parent = prev[parentId]
      let replies = [...parent.replies]
      replies.push(id)
      return {
        ...prev,
        [parentId]: {...parent, replies:replies},
        [commentObj.id]: commentObj}
    })

  }



  const getCommentbyId = useCallback( (commentId) => {
        return commentData[commentId]
  }, [commentIds, commentData])


  return (
    <>
      <h1>Comment System</h1>
      <div className={"user-section"}>
        {users.map( (user) =>
          <button className={`user-btn ${activeUser === user.id ? ' active' : ''}`} onClick={() => setActiveUser(user.id)}>{user.name}</button>
        )}

      <AddComments addComment={addComment} label={"Add Comment"}/>
        {commentIds.map( (commentId) => {
            const comment = commentData[commentId]
            return <CommentItem
                id={commentId}
                text={comment.text}
                replies={comment.replies}
                getCommentbyId={getCommentbyId}
                addReply={addReply}
                userId={comment.user_id}
                activeUser={activeUser}
            />
        })}
      </div>
    </>
  )
}

export default App
