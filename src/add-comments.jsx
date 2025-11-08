import {useState} from 'react'

function AddComment ({addComment, label}){
    const [commentText, setText] = useState('')

    const submit = function() {
        if(commentText.length > 0) {
            addComment(commentText)
            setText('')
        }
    }

    return (
        <div className={"add-new-comment"}>
            <input className={"comment-input"}
                   value={commentText}
                onChange={ (e) => setText(e.target.value.trim()) }
                   onKeyDown={ (e) => {
                       if(e.key === "Enter") submit()

                   }}
            />
            <button onClick={submit}>{label}</button>
        </div>
    )
}

export default AddComment