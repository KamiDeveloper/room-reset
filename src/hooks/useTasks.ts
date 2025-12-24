import useSWR from 'swr'
import { Task } from '@prisma/client'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useTasks() {
    const { data, error, isLoading, mutate } = useSWR<Task[]>('/api/tasks', fetcher, {
        refreshInterval: 1000,
    })

    return {
        tasks: data || [],
        isLoading,
        isError: error,
        mutate,
    }
}
