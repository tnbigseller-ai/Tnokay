/*CMD
  command: ad
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: yes im admin
  group: 
CMD*/

// Check if user pressed Yes or No
if (User.getProperty("await_admin_check")) {

  // Reset the flag
  User.setProperty("await_admin_check", false, "boolean");

  if (request.text == "Yes") {
    // Ask for admin password
    Api.sendMessage({
      chat_id: chat.chatid,
      text: "Ohh, you are the admin. Send me the admin password to access the Admin Panel."
    });
    Bot.runCommand("/sd");
    
    // Set flag to wait for password
    User.setProperty("await_admin_password", true, "boolean");
    return;

  } else {
    // If No pressed, redirect to /start
    Bot.runCommand("/start");
    return;
  }
}
