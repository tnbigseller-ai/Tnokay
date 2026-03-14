/*CMD
  command: /track
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Please Send Your Order Id To Check Live Status.

  <<KEYBOARD

  KEYBOARD
  aliases: 👑 track order
  group: 
CMD*/

let id = message
let orders = Bot.getProperty("orders") || []

let order = orders.find(o => String(o.order_id) == String(id))

if(!order){
Bot.sendMessage("❌ Order not found.")
return
}

let msg =
"╭━━ 📦 *ORDER STATUS* ━━╮\n\n"+
"🆔 Order ID : `"+order.order_id+"`\n"+
"📢 Service : "+order.service+"\n"+
"🔢 Quantity : "+order.qty+"\n\n"+
"💰 Price : ₹"+order.price+"\n"+
"⏱ Status : "+order.status+"\n"+
"╰━━━━━━━━━━━━━━╯"

Bot.sendMessage(msg,{parse_mode:"Markdown"})
