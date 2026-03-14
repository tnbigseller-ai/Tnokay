/*CMD
  command: /admin_package_desc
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

User.setProperty("new_package_desc", message)

Bot.sendMessage("Enter Price per 1K")

Bot.run({
command:"/admin_package_price",
need_reply:true
})
