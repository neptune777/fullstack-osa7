import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes'

export const useAnecdotes = () => {
    const [anecdotes, setAnecdotes] = useState([])
    useEffect(() => {
        anecdoteService.getAll().then(response => {
            setAnecdotes(response)
        })
    }, [])
    const addAnecdote = async (anecdoteObject) => {
        await anecdoteService.createNew(anecdoteObject).then(response => {
            // By using a functional callback overlapping requests can not overwrite each other's additions
            setAnecdotes(current => [...current, response])
        })
    }
    const deleteAnecdote = async (deletableAnecdote) => {
        await anecdoteService.removeAnecdote(deletableAnecdote).then(response => {
            setAnecdotes(current => current.filter(anecdote => anecdote.id !== response.id))
        })
    }
    return { anecdotes, addAnecdote, deleteAnecdote }
}