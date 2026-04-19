import { createCommentScroller } from "./extractor";

let controller: ReturnType<typeof createCommentScroller> | null = null;

console.log("✅ Content script loaded");

function scrollToCommentByText(text: string) {
  const nodes = document.querySelectorAll("ytd-comment-thread-renderer");

  for (const node of nodes) {
    const textEl =
      node.querySelector("#content-text") ||
      node.querySelector("yt-attributed-string");

    const nodeText = textEl?.textContent?.trim();

    if (!nodeText) continue;

    // loose match (safer than exact)
    if (nodeText.includes(text.slice(0, 20))) {
      (node as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      // optional highlight
      (node as HTMLElement).style.outline = "2px solid red";

      setTimeout(() => {
        (node as HTMLElement).style.outline = "";
      }, 2000);

      break;
    }
  }
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === "START") {
    if (!controller) {
      // controller = createCommentScroller(
      //   (batch) => {
      //   console.log("📦 New comments:", batch);

      //   chrome.runtime.sendMessage({
      //     type: "COMMENTS_BATCH",
      //     data: batch,
      //   });
      // });
      controller = createCommentScroller(
        (batch) => {
          console.log("📦 New comments:", batch);

          chrome.runtime.sendMessage({
            type: "COMMENTS_BATCH",
            data: batch,
          });
        },
        msg.query // ✅ second argument
      );
      msg.query
    }

    sendResponse({ status: "started" });
  }

  if (msg.type === "PAUSE") {
    controller?.pause();
    sendResponse({ status: "paused" });
  }

  if (msg.type === "RESUME") {
    controller?.resume();
    sendResponse({ status: "resumed" });
  }

  if (msg.type === "STOP") {
    controller?.stop();
    controller = null;
    sendResponse({ status: "stopped" });
  }

  if (msg.type === "SCROLL_TO_COMMENT") {
    scrollToCommentByText(msg.text);
  }

  return true;
});