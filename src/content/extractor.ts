export type Comment = {
  id: string;
  text: string;
  likes: number;
  replies?: {
    id: string;
    text: string;
    likes: number;
  }[];
};

const sleep = (ms: number) =>
  new Promise<void>((r) => setTimeout(r, ms));

/* -------------------- SCROLL TO COMMENTS -------------------- */
export async function scrollToComments(): Promise<HTMLElement> {
  let el: HTMLElement | null = null;

  for (let i = 0; i < 15; i++) {
    window.scrollBy(0, window.innerHeight);
    await sleep(400);

    el = document.querySelector<HTMLElement>("ytd-comments");
    if (el) break;
  }

  if (!el) throw new Error("Comments section not found");

  const y = el.getBoundingClientRect().top + window.scrollY - 100;

  window.scrollTo({ top: y, behavior: "auto" });

  await sleep(1200);

  return el;
}

/* -------------------- LIKES -------------------- */
function parseLikes(text: string): number {
  const t = text.replace(/,/g, "").toLowerCase();

  if (t.endsWith("k")) return Math.round(parseFloat(t) * 1000);
  if (t.endsWith("m")) return Math.round(parseFloat(t) * 1_000_000);

  const n = parseInt(t, 10);
  return isNaN(n) ? 0 : n;
}

/* -------------------- REPLIES -------------------- */
function extractReplies(thread: Element) {
  const replyNodes = thread.querySelectorAll(
    "ytd-comment-replies-renderer #content-text"
  );

  const replies: Comment["replies"] = [];

  replyNodes.forEach((node, index) => {
    const text = node.textContent?.trim();
    if (!text) return;

    // Try to get likes for reply
    const replyComment = node.closest("ytd-comment-view-model");
    const likesText = replyComment
      ?.querySelector("#vote-count-middle")
      ?.textContent?.trim() || "0";

    replies.push({
      id: text.slice(0, 40) + "-" + index,
      text,
      likes: parseLikes(likesText),
    });
  });

  return replies;
}

/* -------------------- COMMENTS -------------------- */
export function extractCommentsFromDOM(): Comment[] {
  const nodes = document.querySelectorAll("ytd-comment-thread-renderer");

  const results: Comment[] = [];

  nodes.forEach((node, index) => {
    const textEl =
      node.querySelector("#content-text") ||
      node.querySelector("yt-attributed-string");

    const text = textEl?.textContent?.trim();
    if (!text) return;

    const likesText =
      node.querySelector("#vote-count-middle")?.textContent?.trim() || "0";

    results.push({
      id: text.slice(0, 50) + "-" + index,
      text,
      likes: parseLikes(likesText),
      replies: extractReplies(node),
    });
  });

  return results;
}

/* -------------------- REPLY EXPAND (FIXED) -------------------- */

/**
 * Get real clickable button (NOT yt-touch-feedback-shape)
 */
function getReplyButton(thread: HTMLElement) {
  const container = thread.querySelector<HTMLElement>(
    "ytd-button-renderer#more-replies"
  );

  if (!container) return null;

  // REAL clickable element
  return (
    container.querySelector<HTMLElement>("tp-yt-paper-button") ||
    container.querySelector<HTMLElement>("button") ||
    container
  );
}

/**
 * Check if replies are already expanded
 */
function hasExpandedReplies(thread: HTMLElement): boolean {
  const repliesContainer = thread.querySelector("ytd-comment-replies-renderer");
  if (!repliesContainer) return false;
  
  const replyComments = repliesContainer.querySelectorAll("#content-text");
  return replyComments.length > 0;
}

/**
 * Expand replies inside ONE thread (fully recursive)
 */
async function expandRepliesInThread(thread: HTMLElement) {
  let attempts = 0;
  const maxAttempts = 8;

  while (attempts < maxAttempts) {
    // Check if already expanded
    if (hasExpandedReplies(thread)) {
      break;
    }

    const btn = getReplyButton(thread);
    if (!btn) break;

    // Check if button is actually visible and clickable
    const btnRect = btn.getBoundingClientRect();
    if (btnRect.width === 0 || btnRect.height === 0) break;

    const buttonText = btn.textContent?.toLowerCase() || "";
    
    const isReplyExpander =
      buttonText.includes("reply") ||
      buttonText.includes("view") ||
      buttonText.includes("show") ||
      buttonText.includes("more");

    if (!isReplyExpander) break;

    // Store count before clicking
    const beforeCount = thread.querySelectorAll("#content-text").length;

    btn.click();

    // Wait for replies to load
    await sleep(1500); // Increased wait time

    // Check if new content appeared
    const afterCount = thread.querySelectorAll("#content-text").length;
    
    // If no new content appeared after click, we're done
    if (afterCount <= beforeCount) {
      break;
    }

    attempts++;
  }
}

/**
 * Expand replies for all visible threads
 */
async function expandAllRepliesFully() {
  const threads = document.querySelectorAll<HTMLElement>(
    "ytd-comment-thread-renderer"
  );

  for (const thread of Array.from(threads)) {
    const rect = thread.getBoundingClientRect();

    const isVisible =
      rect.top < window.innerHeight * 1.5 &&
      rect.bottom > -300;

    if (!isVisible) continue;

    await expandRepliesInThread(thread);
  }
}

/* -------------------- CONTROLLER -------------------- */
export function createCommentScroller(
  onBatch: (comments: Comment[]) => void,
  query: string
) {
  let running = true;
  let paused = false;

  const seen = new Set<string>();
  const lowerQuery = query?.toLowerCase().trim();

  async function loop() {
    await scrollToComments();

    while (running) {
      if (paused) {
        await sleep(500);
        continue;
      }

      // 1. scroll
      window.scrollBy(0, window.innerHeight);
      await sleep(900);

      // 2. expand replies (FIXED)
      await expandAllRepliesFully();
      await sleep(1200); // Increased from 800

      // 3. extract
      const comments = extractCommentsFromDOM();

      const newComments: Comment[] = [];

      for (const c of comments) {
        if (seen.has(c.id)) continue;

        if (lowerQuery && !c.text.toLowerCase().includes(lowerQuery)) {
          continue;
        }

        seen.add(c.id);
        newComments.push(c);
      }

      if (newComments.length > 0) {
        onBatch(newComments);
      }

      await sleep(1000);
    }
  }

  loop();

  return {
    pause: () => (paused = true),
    resume: () => (paused = false),
    stop: () => (running = false),
  };
}