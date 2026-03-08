/*CMD
  command: /sendmebruh
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: ma

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let email = message;

BBAdmin.installBot({
  bot_id: bot.id,
  email: email
});

Bot.sendMessage(
  "✅ Bot successfully sent to your BB Mail 💌\n\n📩 *Email:* `" + email + "`",
  { parse_mode: "Markdown" }
);
