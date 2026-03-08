/*CMD
  command: /mypurchases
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

let purchases = User.getProperty("my_purchases")

if(!purchases || purchases.length == 0){
  Bot.sendMessage("❌ You have no purchases yet.")
  return
}

let page = 1
User.setProperty("purchase_page", page, "integer")

Bot.runCommand("show_purchase_page")
