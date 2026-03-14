/*CMD
  command: /admin_package_min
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

User.setProperty("new_package_min", parseInt(message))

Bot.sendMessage("Enter Maximum Order")

Bot.run({
command:"/admin_package_max",
need_reply:true
})
