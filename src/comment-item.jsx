import {useState} from 'react'
import AddComments from "./add-comments.jsx";

function CommentItem ({id, text, replies, getCommentbyId, addReply, userId, activeUser}){

    const [isReplying, setReplying] = useState(false)
    const addReplyHelper = (text) => {
        addReply(id, text)
    }
    return (
        <section className={"add-new-comment"} id={id}>
            <div className={"comment-data"}>{text}</div>
            <div className={"action-btn"}>
                 <div className={"btn reply-btn"} onClick={ () => setReplying( (s) => !s)}> Reply </div>
                {userId == activeUser && <div className={"btn edit-btn"}>Edit</div>}
                {userId == activeUser && <div className={"btn delete-btn"}>Delete</div>}
            </div>

            {isReplying &&
                <div className={"reply-section"}>
                    <AddComments label={"Add reply"} addComment={(text) => addReply(id, text)} />
                    {replies.map( (commentId) => {
                        const comment = getCommentbyId(commentId)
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
            }
        </section>
    )
}

export default CommentItem