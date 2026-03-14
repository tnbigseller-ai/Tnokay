/*CMD
  command: /rate_submit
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

let rating = parseInt(params)

let pack = User.getProperty("selected_package")

let ratings = pack.ratings || []

ratings.push(rating)

let avg = ratings.reduce((a,b)=>a+b)/ratings.length

pack.rating = avg.toFixed(1)
pack.ratings = ratings

Bot.sendMessage("⭐ Thanks for rating")
