import {useState} from 'react';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {fakeApi} from '../api/fakeApi.ts';

export const AddUserForm = () => {
    const [name, setName] = useState('');
    const queryClient = useQueryClient();


    const addUserMutation = useMutation({
        mutationFn: fakeApi.addUsers,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey:['users']})
            setName('')
        }
    })

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            addUserMutation.mutate(name)
        }}>

            <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Name'

            />
            <button type='submit' disabled={!name || addUserMutation.isPending}>Add</button>

            {addUserMutation.isError && <p>Error</p>}
            {addUserMutation.isSuccess && <p>Done!</p>}
        </form>
    )
};