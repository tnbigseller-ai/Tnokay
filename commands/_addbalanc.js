/*CMD
  command: /addbalanc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💰 add balance
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

Bot.sendMessage("Send UserID amount\nUsage: 123456789 1\n123456789 is represent as USERID \n1 Represent As Amount")
Bot.runCommand("addbal2")
