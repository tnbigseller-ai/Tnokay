/*CMD
  command: replyToUserNext
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid !== Bot.getProperty("admin")) {
  return;
}

const chatId = Bot.getProp("chatId");

Api.sendMessage({
  chat_id: chatId,
  text: `<b>📞 Reply from admin\n\n-</b> <i>${message}</i>`,
  parse_mode: "html",
  reply_markup: {
    inline_keyboard: [
      [{ text: "Reply to Admin", callback_data: "/live_c" }, style: "danger"]
    ]
  }
});

Bot.sendMessage(`*📞 Reply sent to ${chatId}*`, {
  is_reply: true
});
