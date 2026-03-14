/*CMD
  command: /admin_add_balance
  help: 
  need_reply: false
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("balance_action", "add")

Bot.sendMessage("Enter User ID")

Bot.run({
command:"/admin_balance_user",
need_reply:true
})
