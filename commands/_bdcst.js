/*CMD
  command: /bdcst
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer:  Send the message to broadcast. It can be text, photo (with caption), video (with caption), audio (with caption), voice message (with caption), document (with caption), animation (with caption), sticker, or video note.

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

function broadcast(type, content, caption) {
  HTTP.post({
    url: "https://velion.biz/broadcastapi/broadcast.php",
    body: {
      clientKey: "ck_live_4dc62b7883ea41f37c7c117eeb0a994be49344dfaf25b483",
      type: type,
      content: content,
      caption: caption
    },
    background: true
  });

  Bot.sendMessage("*📢 Broadcast has been started...*");
}

const caption =
  `📢 𝘽𝙧𝙤𝙖𝙙𝙘𝙖𝙨𝙩 𝙗𝙮 𝙖𝙙𝙢𝙞𝙣!\n\n----------\n\n${request.caption}` ||
  "📢 𝘽𝙧𝙤𝙖𝙙𝙘𝙖𝙨𝙩 𝙗𝙮 𝙖𝙙𝙢𝙞𝙣!";

if (request.text) {
  HTTP.post({
    url: "https://velion.biz/broadcastapi/broadcast.php",
    body: {
      clientKey: "ck_live_4dc62b7883ea41f37c7c117eeb0a994be49344dfaf25b483",
      type: "message",
      content: `📢 𝘽𝙧𝙤𝙖𝙙𝙘𝙖𝙨𝙩 𝙗𝙮 𝙖𝙙𝙢𝙞𝙣!\n\n${message}`,
      caption: null
    },
    background: true
  });
  return;
}

if (request.photo && request.photo[0]) {
  return broadcast("photo", request.photo[0].file_id, caption);
}

if (request.video) {
  return broadcast("video", request.video.file_id, caption);
}

if (request.audio) {
  return broadcast("audio", request.audio.file_id, caption);
}

if (request.voice) {
  return broadcast("voice", request.voice.file_id, caption);
}

if (request.document) {
  return broadcast("document", request.document.file_id, caption);
}

if (request.animation) {
  return broadcast("animation", request.animation.file_id, caption);
}

if (request.sticker) {
  return broadcast("sticker", request.sticker.file_id, caption);
}

if (request.video_note) {
  return broadcast("videoNote", request.video_note.file_id, caption);
}
