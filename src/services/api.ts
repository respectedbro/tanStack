import {createApi, type EndpointBuilder, fetchBaseQuery} from '@reduxjs/toolkit/query';

type User = {
    id:number
    name:string
}

export const api = createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({
        baseUrl:'https:jsonplacehplder.typicome.com/'
    }),
    tagTypes: ['Users'],
    endpoints: (build) => ({
        getUsers: build.query<User[], void({
            query: () => 'users',
    provi
                                           })
    })

})