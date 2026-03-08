/*CMD
  command: /removebalanc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: ➖ remove balance
  group: 
CMD*/

if(user.id.toString() != Bot.getProperty("admin_id")){
  return
}

Bot.sendMessage(
"Send:\nUSERID AMOUNT\n\nExample:\n6404295823 200"
)

Bot.runCommand("removebal2")
