import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 2,
  duration: '10s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const response = http.get(__ENV.BASE_URL || 'http://127.0.0.1:4317/api/products');
  check(response, {
    'catalog status is 200': (r) => r.status === 200,
    'catalog returns products': (r) => Array.isArray(r.json()) && r.json().length >= 1,
  });
  sleep(1);
}
