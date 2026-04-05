import http from 'k6/http';
import { check, sleep } from 'k6';
import {BASE_URL, ENDPOINT, LOGIN_PAYLOAD, PARAMS_JSON, TOKEN,} from '../config/endpoint.js';
import { htmlReport } from '../dist/bundle.js'
import { textSummary } from '../dist/index.js'

export function handleSummary(data) {
    return {
        'reports/reports.html': htmlReport(data, { title: 'Reports Test' }),
        stdout: textSummary(data, { indent: ' ', enableColors: true }),
    }
}

export const options = {
    vus: 10,
    duration: '10s',
};

export default function () {

    // POST LOGIN
    const loginRes = http.post(`${BASE_URL}${ENDPOINT.LOGIN}`, LOGIN_PAYLOAD, PARAMS_JSON);

    check(loginRes, {
        'Login API called': (r) => r.status !== 0,
        'Login response time < 1s': (r) => r.timings.duration < 1000,
    });

    // GET USERS
    const HEAD = {
        headers: {
            Authorization: `Bearer ${loginRes.json('token') || TOKEN}`,
            'Content-Type': 'application/json',
        },
    };

    
    const usersRes = http.get(`${BASE_URL}${ENDPOINT.GET_USERS}`, HEAD);

    check(usersRes, {
        'Get Users status 200': (r) => r.status === 200,
        'Get Users response time < 1s': (r) => r.timings.duration < 1000,
    });

    sleep(1);
}
