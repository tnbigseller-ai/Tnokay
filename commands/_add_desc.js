/*CMD
  command: /add_desc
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

User.setProperty("new_desc",message)
Bot.sendMessage("📝 Send price")
Bot.runCommand("/add_price")
