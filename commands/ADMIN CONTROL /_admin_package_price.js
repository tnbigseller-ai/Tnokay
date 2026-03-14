/*CMD
  command: /admin_package_price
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

User.setProperty("new_package_price", parseFloat(message))

Bot.sendMessage("Enter Minimum Order")

Bot.run({
command:"/admin_package_min",
need_reply:true
})
