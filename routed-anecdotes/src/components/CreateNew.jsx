import { useNavigate } from "react-router"
import { useField } from '../hooks/index'
import { useAnecdotes } from '../hooks/useAnecdotes'

const CreateNew = () => {
  const { addAnecdote } = useAnecdotes()
  const contentHook = useField('text')
  const authorHook = useField('text')
  const infoHook = useField('text')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await addAnecdote({ content: contentHook.value, author: authorHook.value, info: infoHook.value, votes: 0 })
    navigate("/")
  }

  const reset = () => {
    contentHook.reset()
    authorHook.reset()
    infoHook.reset()
  }
  const modifyHookInstanceForInput = (hook) => {
    return { ...hook, reset: undefined }
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input
            {...modifyHookInstanceForInput(contentHook)}
          />
        </div>
        <div>
          author
          <input
            {...modifyHookInstanceForInput(authorHook)}
          />
        </div>
        <div>
          url for more info
          <input
            {...modifyHookInstanceForInput(infoHook)}
          />
        </div>
        <button>create</button>
        <button type='button' onClick={reset}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
