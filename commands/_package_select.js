/*CMD
  command: /package_select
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

let index = parseInt(params)

// get service id
let service_id = User.getProperty("selected_service_id")

let services = Bot.getProperty("services")

if(!services){
Bot.sendMessage("❌ Services not found.")
return
}

// find service again
let service = services.find(s => String(s.id) == String(service_id))

if(!service){
Bot.sendMessage("❌ Service not found.")
return
}

let packages = service.packages

if(!packages){
Bot.sendMessage("❌ Packages not found.")
return
}

// support object or array
let pkgs = Array.isArray(packages) ? packages : Object.values(packages)

let pack = pkgs[index]

if(!pack){
Bot.sendMessage("❌ Package not found.")
return
}

// save package
User.setProperty("selected_package", pack, "json")

// SAFE VALUES
let name = pack.name || "Package"
let desc = pack.description || "No description"
let min = pack.min || 1
let max = pack.max || 1000

// SAFE PRICE
let price = pack.price

if(price == undefined){
price = 0
}

price = parseFloat(price)

if(isNaN(price)){
price = 0
}

price = price.toFixed(2)

let msg =
"╭━━━ 📦 *SERVICE DETAILS* ━━━╮\n\n"+
"📢 *Service* : "+name+"\n\n"+
"📝 *Description* :\n"+desc+"\n\n"+
"📊 *Order Limits*\n"+
"┣ 📦 Min : "+min+"\n"+
"┣ 📦 Max : "+max+"\n\n"+
"💰 *Price / 1K* : ₹"+price+"\n\n"+
"╰━━━━━━━━━━━━━━━━━━╯"

let buttons = [
[
{title:"✅ Order Now", command:"/order_quantity"}
]
]

Bot.sendInlineKeyboard(buttons, msg)
