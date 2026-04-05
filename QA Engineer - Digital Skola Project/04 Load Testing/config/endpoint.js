export const BASE_URL = 'https://belajar-bareng.onrender.com';

export const ENDPOINT = {
    LOGIN: '/login',
    GET_USERS: '/users',
};

export const LOGIN_PAYLOAD = JSON.stringify({
    username: 'admin',
    password: 'admin',
});

export const PARAMS_JSON = {
    headers: {
        'Content-Type': 'application/json',
    },
};

// Token (karena API login tidak return token)
export const TOKEN =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzcxMjUyOTYyLCJleHAiOjE3NzEyNTY1NjJ9.aIznpWZz2mLs4v5v9FZPqU2CPgDiXCpOclF-_csUHv4';
