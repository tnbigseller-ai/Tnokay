/*CMD
  command: /setadm
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: id

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("admin_id", user.id, "string")
Bot.sendMessage("✅ You are now admin")
