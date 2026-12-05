import { useNavigate } from "react-router"
import { useField } from '../hooks/index'

const CreateNew = ({ addAnecdote }) => {
  const contentHook = useField('text')
  const authorHook = useField('text')
  const infoHook = useField('text')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    addAnecdote({ content: contentHook.value, author: authorHook.value, info: infoHook.value, votes: 0 })
    navigate("/")
  }

  const reset = () => {
    contentHook.reset()
    authorHook.reset()
    infoHook.reset()
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input
            {...contentHook}
          />
        </div>
        <div>
          author
          <input
            {...authorHook}
          />
        </div>
        <div>
          url for more info
          <input
            {...infoHook}
          />
        </div>
        <button>create</button>
        <button type='button' onClick={reset}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
