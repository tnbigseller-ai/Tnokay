/*CMD
  command: /addstock
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 📦 add stock
  group: 
CMD*/

if(user.id != Bot.getProperty("admin_id")) return

let args = message.split(" ")
let mode = args[1]
let duration = args[2]
let key = args[3]

let stock = Bot.getProperty("stock_" + mode + "_" + duration)
if(!stock){ stock = [] }

stock.push(key)

Bot.setProperty("stock_" + mode + "_" + duration, stock, "json")

Bot.sendMessage("Stock Added ✅") //done
