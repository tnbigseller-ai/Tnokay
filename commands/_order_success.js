/*CMD
  command: /order_success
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

// ==============================
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

let data = JSON.parse(content)

if(!data.order){
Bot.sendMessage("❌ Order failed. Try again.")
return
}

let order_id = data.order

// ORDER DATABASE
let orders = Bot.getProperty("orders") || []

let orderData = {
order_id: order_id,
user_id: user.telegramid,
service: User.getProperty("selected_package").name,
qty: User.getProperty("order_qty"),
link: User.getProperty("order_link"),
price: User.getProperty("order_price"),
status: "Processing",
date: new Date().toLocaleString()
}

orders.push(orderData)

Bot.setProperty("orders", orders, "json")

// CHANNEL MESSAGE
let channelMsg =
"╭━━━ 📦 *NEW ORDER RECEIVED* ━━━╮\n\n"+
"🆔 *Order ID* : `"+order_id+"`\n"+
"👤 *User ID* : `"+orderData.user_id+"`\n"+
"📢 *Service* : "+orderData.service+"\n\n"+
"📊 *Order Details*\n"+
"┣ 🔢 Quantity : "+orderData.qty+"\n"+
"┣ 🔗 Link : "+orderData.link+"\n\n"+
"💰 *Total Price* : ₹"+orderData.price+"\n"+
"⏱ *Status* : Processing\n"+
"╰━━━━━━━━━━━━━━━━━━━━━╯"

Api.sendMessage({
chat_id: Bot.getProperty("order_channel"),
text: channelMsg,
parse_mode: "Markdown"
})

// USER MESSAGE
let userMsg =
"╭━━━ ✅ *ORDER PLACED* ━━━╮\n\n"+
"🆔 *Order ID* : `"+order_id+"`\n"+
"📢 *Service* : "+orderData.service+"\n"+
"🔢 *Quantity* : "+orderData.qty+"\n\n"+
"💰 *Paid* : ₹"+orderData.price+"\n"+
"🔗 *Link* : "+orderData.link+"\n\n"+
"⚡ Your order is processing.\n\n"+
"Use *Track Order* with ID:\n`"+order_id+"`\n"+
"╰━━━━━━━━━━━━━━━━━━━━╯"

Bot.sendMessage(userMsg,{parse_mode:"Markdown"})
