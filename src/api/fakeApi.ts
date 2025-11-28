export type User = {
    id: number,
    name: string
}

const users: User[] = [
    {id: 1, name: 'Alex'},
    {id: 2, name: 'Bob'}
];

export const fakeApi = {
    async getUsers() {
        console.log('Fetching users from fakeApi...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        return [...users];
    },

    async addUsers(name: string) {

        console.log('Adding users from fakeApi...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        const newUser = {id: Date.now(), name}
        users.push(newUser)
        return [...users];
    }
};