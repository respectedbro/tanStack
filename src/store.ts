import {configureStore} from '@reduxjs/toolkit';

export const store = configureStore({
    reducer: {
        [api.reducerPath] : api.re
    }
})