/*CMD
  command: /clone
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Please enter your bot token:

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* ===== TOKEN RECEIVE ===== */
var token = message;

// save token temporarily (optional but safe)
User.setProp("CLONE_TOKEN", token, "text");

// clone bot
BBAdmin.cloneBot({
  bot_id: 2875482,
  token: token,
  run_now: true,
  bot_properties: [
    { name: "key", value: user.telegramid }
  ]
});

// verify token
HTTP.get({
  url: "https://api.telegram.org/bot" + token + "/getMe",
  success: "clone_done"
});
