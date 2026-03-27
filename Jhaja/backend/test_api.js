const http = require('http');

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTc0Mjg0Nzc3NSwiZXhwIjoxNzQyODUxMzc1fQ.Ba3o_mAkmO6I0EOYAn1jGYsUpBtXfN2tDuNbECIB';

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/orders',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response:', data);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();
