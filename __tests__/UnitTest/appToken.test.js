const {getAppToken} = require('../../src/main/util/appToken');

it('should check app token', async () => {
  const result = await getAppToken();
  expect(result).toBe('');
});
