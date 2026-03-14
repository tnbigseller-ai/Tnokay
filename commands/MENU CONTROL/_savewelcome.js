/*CMD
  command: /savewelcome
  help: 
  need_reply: true
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("welcome_message", message, "string")

Bot.sendMessage("✅ Welcome message updated successfully")
