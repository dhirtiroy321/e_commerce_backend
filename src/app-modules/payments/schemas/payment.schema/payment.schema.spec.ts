import { PaymentSchema } from './payment.schema';

describe('PaymentSchema', () => {
  it('should be defined', () => {
    expect(new PaymentSchema()).toBeDefined();
  });
});
