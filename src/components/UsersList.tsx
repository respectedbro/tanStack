import {useQuery} from '@tanstack/react-query';
import {fakeApi} from '../api/fakeApi.ts';

export function UsersList() {
    const {data, isLoading, isError} = useQuery( {
        queryKey:['users'],
        queryFn:fakeApi.getUsers
    })

    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>Error...</p>

    return <ul></ul>
}