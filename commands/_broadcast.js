/*CMD
  command: /broadcast
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *📢 Send the message to broadcast, it can be text, photo ( with caption ), video ( with caption ), audio ( with caption ), voice message ( with caption ), document ( with caption ), animation ( with caption ), sticker and video note.*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let admin = 6404295823

if (user.telegramid != admin) {
  return
}

let allUsers = Bot.getProperty("allUsers")

if (!allUsers) {
  allUsers = []
}

if (allUsers.length == 0) {
  Bot.sendMessage("❌ No users found")
  return
}

let total = allUsers.length

Bot.sendMessage("📢 Broadcasting to " + total + " users...")

let success = 0
let failed = 0
let removeUsers = []

for (var i = 0; i < total; i++) {

  let userId = allUsers[i]

  function afterSend(result) {

    if (result.ok) {
      success++
    } else {

      failed++

      if (result.error_code == 403 || result.error_code == 400) {
        removeUsers.push(userId)
      }

    }

    if (success + failed == total) {

      if (removeUsers.length > 0) {

        let newUsers = allUsers.filter(function(id){
          return !removeUsers.includes(id)
        })

        Bot.setProperty("allUsers", newUsers, "json")

      }

      Bot.sendMessage(
        "✅ Broadcast Completed\n\n" +
        "👥 Total Users: " + total + "\n" +
        "✅ Success: " + success + "\n" +
        "❌ Failed: " + failed + "\n" +
        "🧹 Removed: " + removeUsers.length
      )

    }

  }

  let caption = request.caption ? request.caption : ""

  if (request.photo) {

    Api.sendPhoto({
      chat_id: userId,
      photo: request.photo[0],
      caption: caption,
      parse_mode: "HTML"
    }, afterSend)

  }

  else if (request.video) {

    Api.sendVideo({
      chat_id: userId,
      video: request.video,
      caption: caption,
      parse_mode: "HTML"
    }, afterSend)

  }

  else if (request.audio) {

    Api.sendAudio({
      chat_id: userId,
      audio: request.audio,
      caption: caption,
      parse_mode: "HTML"
    }, afterSend)

  }

  else if (request.document) {

    Api.sendDocument({
      chat_id: userId,
      document: request.document,
      caption: caption,
      parse_mode: "HTML"
    }, afterSend)

  }

  else if (request.sticker) {

    Api.sendSticker({
      chat_id: userId,
      sticker: request.sticker
    }, afterSend)

  }

  else if (request.text) {

    Api.sendMessage({
      chat_id: userId,
      text: request.text,
      parse_mode: "HTML"
    }, afterSend)

  }

}
