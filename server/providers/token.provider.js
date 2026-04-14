const jwt = require('jsonwebtoken');

var secretKey = require('../config/config').secretKey;

jwt.sign({ foo: 'bar' }, secretKey, { algorithm: 'HS256' }, function (err, token) {
  if (err) console.error(err);
  else console.log(token);
});
