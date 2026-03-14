/*CMD
  command: /order_quantity_input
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

let q = parseInt(message)

let pack = User.getProperty("selected_package")

if(q < pack.min || q > pack.max){

Bot.sendMessage("❌ Quantity must be between "+pack.min+" and "+pack.max)

return

}

User.setProperty("order_qty", q)

Bot.sendMessage("Send link")

Bot.run({
command:"/order_link",
need_reply:true
})
