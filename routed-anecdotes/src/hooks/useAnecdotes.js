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
    const addAnecdote = (anecdoteObject) => {
        anecdoteService.createNew(anecdoteObject).then(response => {
            // By using a functional callback overlapping requests can not overwrite each other's additions
            setAnecdotes(current => [...current, response])
        })
    }
    return { anecdotes, addAnecdote }
}