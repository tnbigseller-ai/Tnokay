/*CMD
  command: /deliver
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

// DELETE MESSAGE SAFELY
try{
  if(request && request.message){
    Api.deleteMessage({
      chat_id: chat.chatid,
      message_id: request.message.message_id
    })
  }
}catch(e){}

// GET PACKAGE ID
let id = params ? params.toString().trim() : null
if(!id){
  Bot.sendMessage("❌ Invalid package ID")
  return
}

// GET PACKAGE DATA
let data = Bot.getProperty("pkg_" + id)
if(!data){
  Bot.sendMessage("❌ Package not found")
  return
}

// BALANCE
let balance = Libs.ResourcesLib.userRes("balance")
let currentBalance = Number(balance.value()) || 0
let price = Number(data.price) || 0

// USER INFO
let username = user.username ? "@" + user.username : "N/A"
let firstName = user.first_name ? user.first_name : "User"
let userId = user.telegramid
let productName = data.name ? data.name : "Product"

// CHECK BALANCE
if(currentBalance < price){

Api.sendMessage({
  chat_id: chat.chatid,
  text:
  "🏪 *STORE PURCHASE FAILED*\n\n"+
  "💰 Wallet Balance: ₹"+currentBalance+"\n"+
  "📦 Product Price: ₹"+price+"\n\n"+
  "⚠️ Insufficient balance.\n"+
  "Please add funds and try again.",
  parse_mode:"Markdown",
  reply_markup:{
    inline_keyboard:[
      [{text:"💰 Add Balance",callback_data:"/balance"}],
      [{text:"🏠 Main Menu",callback_data:"/start"}]
    ]
  }
})

return
}

// DEDUCT BALANCE
balance.add(-price)

let remaining = Number(balance.value()) || 0

// SAVE PURCHASE
let purchases = User.getProperty("purchases")
if(!purchases){ purchases = [] }

purchases.push({
  id: id,
  name: productName,
  price: price,
  time: new Date().toISOString()
})

User.setProperty("purchases", purchases, "json")

// HELPER TO ESCAPE HTML (Prevents errors from < or > symbols)
function escapeHTML(text) {
  if(!text) return "N/A";
  return text.toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ... [Keep your existing Delete, Package ID, and Balance logic here] ...

// CLEAN DATA FOR TELEGRAM
let safeName = escapeHTML(firstName);
let safeProduct = escapeHTML(productName);
let safeUser = escapeHTML(username);

// USER RECEIPT (Switching to HTML)
Api.sendMessage({
  chat_id: chat.chatid,
  text:
  "<b>🧾 PURCHASE RECEIPT</b>\n\n"+
  "<b>👤 Customer:</b> "+safeName+"\n"+
  "<b>🔗 Username:</b> "+safeUser+"\n"+
  "<b>🆔 User ID:</b> <code>"+userId+"</code>\n\n"+
  "<b>📦 Product:</b> "+safeProduct+"\n"+
  "<b>🆔 Package ID:</b> <code>"+id+"</code>\n\n"+
  "<b>💰 Amount Paid:</b> ₹"+price+"\n"+
  "<b>💳 Remaining Balance:</b> ₹"+remaining+"\n\n"+
  "<b>✅ Status:</b> Delivered\n"+
  "<i>⚡ Instant Digital Delivery</i>",
  parse_mode:"HTML",
  reply_markup:{
    inline_keyboard:[
      [{text:"📦 Proof Channel",url:"https://t.me/CodeFather_Robot"}],
      [{text:"🛒 Buy More",callback_data:"/buy"}, {text:"🏠 Main Menu",callback_data:"/start"}]
    ]
  }
})

// CHANNEL ALERT (Fixing the exact error from your screenshot)
Api.sendMessage({
  chat_id: "-1003787579903",
  text:
  "📢 <b>NEW CUSTOMER PURCHASE</b>\n\n"+
  "<b>👤 Customer:</b> "+safeName+"\n"+
  "<b>🔗 Username:</b> "+safeUser+"\n"+
  "<b>🆔 User ID:</b> <code>"+userId+"</code>\n\n"+
  "<b>📦 Product:</b> "+safeProduct+"\n"+
  "<b>💰 Amount Paid:</b> ₹"+price+"\n\n"+
  "<b>✅ Order Status:</b> Delivered",
  parse_mode:"HTML",
  reply_markup:{
    inline_keyboard:[
      [{text:"🤖 Visit Bot",url:"https://t.me/CodeFatherRobot"}],
      [{text:"📢 Main Channel",url:"https://t.me/techmagicc"}]
    ]
  }
})

// ... [Keep your File Delivery logic, just change parse_mode to "HTML" and use <b> instead of *] ...
// FILE DELIVERY
if(data.type == "file" && data.file){

Api.sendDocument({
  chat_id: chat.chatid,
  document: data.file,
  caption:
  "📦 *Product Delivered*\n\n"+
  "📦 Product: "+productName+"\n\n"+
  "🙏 Thank you for purchasing!",
  parse_mode:"Markdown"
})

}
