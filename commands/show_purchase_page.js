/*CMD
  command: show_purchase_page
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
  Bot.sendMessage("No purchases found.")
  return
}

let page = User.getProperty("purchase_page")
if(!page){ page = 1 }

let perPage = 5
let totalPages = Math.ceil(purchases.length / perPage)

if(page > totalPages){ page = totalPages }
if(page < 1){ page = 1 }

let start = (page - 1) * perPage
let end = start + perPage

let text = "📦 *My Purchases*\n\n"

for(let i = start; i < end && i < purchases.length; i++){
  let p = purchases[i]
  text +=
  "🔑 `" + p.key + "`\n" +
  "🎮 " + p.mode +
  " | ⏳ " + p.duration + " Days\n" +
  "📅 " + p.date + "\n\n"
}

text += "Page " + page + " / " + totalPages

let buttons = []

if(page > 1){
  buttons.push({title:"⬅ Prev", command:"prev_page"})
}

if(page < totalPages){
  buttons.push({title:"Next ➡", command:"next_page"})
}

Bot.sendInlineKeyboard([buttons], text, {parse_mode:"Markdown"})
