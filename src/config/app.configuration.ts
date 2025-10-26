import { registerAs } from '@nestjs/config';

let config = {
  localhost: {
    port: 4107,
    uploadLimit: '250mb',
    env: 'localhost',
    uiUrl: 'http://localhost:8100',
    razorpayKeyId: 'rzp_test_RXfKKjR83uZftI',
    razorpayKeySecret: 'JxI2QBOceRjxKnFhCyXAMaFq',
  },
  dev: {
    port: 4107,
    uploadLimit: '250mb',
    env: 'dev',
    uiUrl: '/',
    razorpayKeyId: 'rzp_test_RXfKKjR83uZftI',
    razorpayKeySecret: 'JxI2QBOceRjxKnFhCyXAMaFq',
  },
};

export default registerAs(
  'app',
  () => config[process.env.NODE_ENV || 'dev'] || config['dev'],
);
