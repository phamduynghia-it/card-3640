// Khi xem mẫu trực tiếp, nội dung gốc nằm trong noi-dung.js.
const cardSettings = {"messages":["Happy new year","Chúc tình yêu\ncủa anh","năm mới thật\nnhiều bình an","và hạnh phúc.","Mong em luôn \nkhỏe mạnh,","xinh đẹp,","rạng rỡ","và lúc nào cũng\nđược yêu thương","theo cách dịu \ndàng nhất.","Cảm ơn em vì \nđã đến bên anh,","làm cho mỗi ngày \ntrở nên ấm áp hơn. 🩷","Năm mới,","mong nụ cười của \nem vẫn luôn đó","và anh luôn \nlà người","được nhìn thấy \nnó đầu tiên"],"messageIntervalMs":3800,"finalText":"anh yêu em 🤍","backgroundText":"Happy New Year 2027","backgroundColor":"#ffa3e0","textColor":"#b3ccff","heartColor":"#ff69b4","music":"./assets/user_music.mp3"};

function toRgb(hex, fallback) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return { r, g, b };
}

const messageIntervalMs = Number(cardSettings.messageIntervalMs ?? countdownContent.messageIntervalMs);
const cardContent = {
  ...countdownContent,
  ...cardSettings,
  backgroundText: (cardSettings.backgroundText ?? countdownContent.backgroundText) || " ",
  messages: (cardSettings.messages ?? countdownContent.messages).filter(message => message.trim()),
  messageIntervalMs: Number.isFinite(messageIntervalMs) && messageIntervalMs > 0
    ? Math.min(7600, Math.max(3000, messageIntervalMs))
    : 3800,
  textColor: toRgb(cardSettings.textColor, countdownContent.textColor),
  heartColor: toRgb(cardSettings.heartColor, countdownContent.heartColor),
  music: cardSettings.music || ""
};
