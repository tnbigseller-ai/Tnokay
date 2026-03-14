/*CMD
  command: /set_language
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("language", params)
Bot.sendMessage("Language updated")
