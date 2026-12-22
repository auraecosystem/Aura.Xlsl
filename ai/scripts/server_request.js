const nock = require('nock');

nock('https://localhost:8080', {
  reqheaders: {
    'authorization': '',
    'content-type': 'application/json'
  }
})
.get('/protected/resource')
.reply(200, 'Authenticated content');
