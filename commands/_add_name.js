/*CMD
  command: /add_name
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

User.setProperty("new_name",message)
Bot.sendMessage("📝 Send description")
Bot.runCommand("/add_desc")
