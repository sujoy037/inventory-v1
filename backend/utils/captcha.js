const svgCaptcha = require('svg-captcha');

const captchaStore = new Map();

const generateCaptcha = () => {
  const captcha = svgCaptcha.create({
    noise: 2,                   // Moderate noise to make bots harder
    color: false,               // Disable random colors (forces black text)
    background: '#ffffff',      // White background for contrast
    width: 150,
    height: 50,
    fontSize: 50,
    ignoreChars: '0oO1ilI',     // Avoid visually similar characters
  });

  const captchaId = Math.random().toString(36).substring(2, 15);
  captchaStore.set(captchaId, captcha.text.toLowerCase());

  setTimeout(() => captchaStore.delete(captchaId), 5 * 60 * 1000);

  const base64Captcha = Buffer.from(captcha.data).toString('base64');
  const base64CaptchaUrl = `data:image/svg+xml;base64,${base64Captcha}`;

  return { captchaImage: base64CaptchaUrl, captchaId };
};

const verifyCaptcha = (captchaId, captcha) => {
  const storedCaptcha = captchaStore.get(captchaId);
  captchaStore.delete(captchaId);
  return storedCaptcha && storedCaptcha === captcha.toLowerCase();
};

module.exports = { generateCaptcha, verifyCaptcha };
