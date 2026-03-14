/*CMD
  command: /admin_save_package_api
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

let api_id = parseInt(message)

if(isNaN(api_id)){
  Bot.sendMessage("❌ Invalid API Service ID. Please send a number.")
  return
}

// GET SAVED DATA
let name = User.getProperty("new_service_name")
let pack = User.getProperty("new_package_name")
let desc = User.getProperty("new_package_desc")
let price = parseFloat(User.getProperty("new_package_price"))
let min = parseInt(User.getProperty("new_package_min"))
let max = parseInt(User.getProperty("new_package_max"))

if(!name || !pack){
  Bot.sendMessage("❌ Missing service or package name.")
  return
}

if(isNaN(price)) price = 0
if(isNaN(min)) min = 1
if(isNaN(max)) max = 1000

// GET SERVICES
let services = Bot.getProperty("services")

if(!services || !Array.isArray(services)){
  services = []
}

// SAFE ID GENERATION
let id = services.length + 1

// CREATE SERVICE
let service = {
  id: id,
  name: name,
  packages: [
    {
      name: pack,
      description: desc || "No description",
      price: price,
      min: min,
      max: max,
      service_id: api_id
    }
  ]
}

services.push(service)

Bot.setProperty("services", services, "json")

Bot.sendMessage(
"✅ *Service Added Successfully*\n\n"+
"📢 Service : "+name+"\n"+
"📦 Package : "+pack+"\n"+
"💰 Price : ₹"+price+"/1K\n"+
"🆔 API ID : "+api_id,
{parse_mode:"Markdown"}
)
