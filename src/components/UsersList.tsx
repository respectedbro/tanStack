import {useQuery} from '@tanstack/react-query';
import {fakeApi} from '../api/fakeApi.ts';

export function UsersList() {
    const {data, isLoading, isError, refetch} = useQuery({
        queryKey: ['users'],
        queryFn: fakeApi.getUsers
    })

    if (isLoading) return <p>Loading...</p>
    if (isError) return <p>Error...</p>

    return (
        <div>
            <ul>
                {data?.map(user => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
            <button onClick={() => refetch()}>Update</button>
        </div>
    )
}