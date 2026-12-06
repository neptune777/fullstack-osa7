import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes'

export const useAnecdotes = () => {
    const [anecdotes, setAnecdotes] = useState([])
    useEffect(() => {
        anecdoteService.getAll().then(response => {
            console.log('response:', response)
            setAnecdotes(response)
        })
    }, [])
    return { anecdotes }
}