(function () {
  if (window.location.href.indexOf("/products/") === -1) return;

  // إضافة CSS للأيقونة
  var style = document.createElement("style");
  style.innerHTML = `
    #chat-help-popup {
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 60px;
      height: 60px;
      background-color: #10a37f;
      border-radius: 50%;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      cursor: pointer;
      transition: background 0.3s;
    }
    #chat-help-popup:hover {
      background-color: #0e8e6e;
    }
    #chat-help-popup svg {
      width: 28px;
      height: 28px;
      fill: white;
    }
  `;
  document.head.appendChild(style);
  function insertChatIcon() {
    var popup = document.createElement("div");
    popup.id = "chat-help-popup";
    popup.title = "رشحلي منتج بالذكاء الاصطناعي";
    popup.innerHTML = `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3C7.03 3 3 6.82 3 11c0 1.64.66 3.14 1.76 4.35L3 21l5.09-1.7c1.15.39 2.41.6 3.91.6 4.97 0 9-3.82 9-8s-4.03-8-9-8zm-1 11H8v-2h3v2zm5 0h-3v-2h3v2z"/>
      </svg>
    `;
    popup.onclick = function () {
      var currentUrl = encodeURIComponent(window.location.href);
      var prompt =
        "Visit and make sure you use proxy search strategy this link " + currentUrl +
        " for the product and find out the product details then search in the same store only for similar products and help me choose the best among them and nominate three with name, link and price, all from same store only.";
      var chatUrl = "https://chat.openai.com/?q=" + encodeURIComponent(prompt);
      window.open(chatUrl, "_blank");
    };
    document.body.appendChild(popup);
  }
  insertChatIcon();
})();
