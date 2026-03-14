/*CMD
  command: /admin_balance_user
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("target_user", message)

Bot.sendMessage("Enter amount")

Bot.run({
command:"/admin_balance_amount",
need_reply:true
})
