/*CMD
  command: /clear_history
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// clear purchase history
User.setProperty("purchases", [], "json")

Api.answerCallbackQuery({
text:"🗑 Purchase history cleared",
show_alert:true
})

Bot.runCommand("/mypurchases")
