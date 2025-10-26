import { registerAs } from '@nestjs/config';

const razorpay = {
    localhost: {
        key_id: 'rzp_test_abc123xyz',       // ← your test key
        key_secret: 'abcd1234efgh5678',     // ← your test secret
    },
    dev: {
        key_id: 'rzp_test_abc123xyz',
        key_secret: 'abcd1234efgh5678',
    },
};

export default registerAs(
    'razorpay',
    () => razorpay[process.env.NODE_ENV || 'dev'] || razorpay['dev'],
);
