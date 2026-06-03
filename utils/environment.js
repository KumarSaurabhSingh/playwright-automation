const dotenv = require('dotenv');

const environment =
    process.env.TEST_ENV || 'qa';

dotenv.config({
    path: `./config/${environment}.env`
});

module.exports = {

    environment,

    baseUrl:
        process.env.BASE_URL,

    username:
        process.env.USERNAME,

    password:
        process.env.PASSWORD
};