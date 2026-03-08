/*CMD
  command: /sd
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

// Check if we're waiting for the admin password
if (User.getProperty("await_admin_password")) {

  // Reset flag
  User.setProperty("await_admin_password", false, "boolean");

  if (request.text == "TbsGaming6010") {
    // Correct password → run /adminVs (Admin Panel)
    Bot.runCommand("/adminVs");
    return;

  } else {
    // Incorrect password → show message and run /start
    Api.sendMessage({
      chat_id: chat.chatid,
      text: "❌ Incorrect password!"
    });

    Bot.runCommand("/start");
    return;
  }
}
