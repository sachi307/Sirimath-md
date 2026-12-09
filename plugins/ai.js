
import axios from 'axios';

export default {
  pattern: 'ai',
  desc: 'Chat with AI',
  react: '🤖',

  async execute(m, { conn, args, q }) {
    if (!q) {
      return m.reply(
        `*🤖 AI එකට මොනවද අහන්නේ?*

උදා:
.ai hello
.ai mata joke ekak kiyanna`
      );
    }

    try {
      await m.reply('*🤖 Thinking...*');

      const url = `https://text.pollinations.ai/${encodeURIComponent(q)}?model=openai`;

      const res = await axios.get(url, {
        timeout: 60000,
        responseType: 'text'
      });

      const replyText = String(res.data).trim();

      if (!replyText) {
        return m.reply('*🤖 AI එකෙන් පිළිතුරක් ලැබුණේ නැහැ!*');
      }

      await conn.sendMessage(
        m.chat,
        {
          text: `*🤖 SRIMATH AI*

${replyText}

_> Powered by Sachintha_`
        },
        { quoted: m }
      );

    } catch (e) {
      console.error('AI Plugin Error:', e.message);

      await m.reply(
        '*❌ AI Error!*\n\nආයෙත් ටික වෙලාවකින් Try කරන්න!'
      );
    }
  }
};
