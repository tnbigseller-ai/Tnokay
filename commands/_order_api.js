/*CMD
  command: /order_api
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

let api = Bot.getProperty("api_url")
let key = Bot.getProperty("api_key")
let channel = Bot.getProperty("order_channel")

let pack = User.getProperty("selected_package")
let qty = parseInt(User.getProperty("order_qty"))
let link = User.getProperty("order_link")
let price = parseFloat(User.getProperty("order_price"))

if(isNaN(price)){ price = 0 }
price = price.toFixed(2)

// SEND ORDER TO API
HTTP.post({
  url: api,
  body:{
    key: key,
    action: "add",
    service: pack.service_id,
    link: link,
    quantity: qty
  },
  success: "/order_success"
})
