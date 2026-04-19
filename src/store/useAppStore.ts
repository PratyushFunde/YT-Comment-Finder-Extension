// import { create } from "zustand";

// type Comment = {
//     id: string;
//     text: string;
//     likes: number;
// };

// type State = {
//     comments: Comment[];
//     results: Comment[];
//     query: string;
//     isScanning: boolean;

//     setQuery: (q: string) => void;

//     startScan: () => Promise<void>;
//     pauseScan: () => Promise<void>;
//     resumeScan: () => Promise<void>;
//     stopScan: () => Promise<void>;

//     addCommentsBatch: (batch: Comment[]) => void;

//     findAnswers: () => void;
//     goToComment: (text: string) => Promise<void>;
// };

// export const useAppStore = create<State>((set, get) => {
//     // 🔥 keep dedupe outside state (faster, avoids re-renders)
//     const seen = new Set<string>();

//     // 🔥 listen once for streaming data
//     chrome.runtime.onMessage.addListener((msg) => {
//         if (msg.type === "COMMENTS_BATCH") {
//             get().addCommentsBatch(msg.data);
//         }
//     });

//     return {
//         comments: [],
//         results: [],
//         query: "",
//         isScanning: false,

//         setQuery: (query) => set({ query }),

//         /* -------------------- START -------------------- */
//         startScan: async () => {
//             const { query } = get();

//             const [tab] = await chrome.tabs.query({
//                 active: true,
//                 currentWindow: true,
//             });

//             if (!tab?.id || !tab.url?.includes("youtube.com/watch")) {
//                 console.warn("⚠️ Open a YouTube video first");
//                 return;
//             }

//             // Always START fresh
//             set({
//                 comments: [],
//                 results: [],
//                 isScanning: true,
//             });

//             await chrome.tabs.sendMessage(tab.id, { type: "START", query });
//         },

//         /* -------------------- PAUSE -------------------- */
//         pauseScan: async () => {
//             const [tab] = await chrome.tabs.query({
//                 active: true,
//                 currentWindow: true,
//             });

//             if (!tab?.id) return;

//             await chrome.tabs.sendMessage(tab.id, { type: "PAUSE" });

//             set({ isScanning: false });
//         },

//         /* -------------------- RESUME -------------------- */
//         resumeScan: async () => {
//             const [tab] = await chrome.tabs.query({
//                 active: true,
//                 currentWindow: true,
//             });

//             if (!tab?.id) return;

//             await chrome.tabs.sendMessage(tab.id, { type: "RESUME" });

//             set({ isScanning: true });
//         },

//         /* -------------------- STOP -------------------- */
//         stopScan: async () => {
//             const [tab] = await chrome.tabs.query({
//                 active: true,
//                 currentWindow: true,
//             });

//             if (!tab?.id) return;

//             await chrome.tabs.sendMessage(tab.id, { type: "STOP" });

//             set({ isScanning: false });
//         },

//         /* -------------------- STREAM HANDLER -------------------- */
//         addCommentsBatch: (batch) => {
//             const newOnes: Comment[] = [];

//             for (const c of batch) {
//                 if (seen.has(c.id)) continue;
//                 seen.add(c.id);
//                 newOnes.push(c);
//             }

//             if (newOnes.length === 0) return;

//             set((state) => ({
//                 comments: [...newOnes, ...state.comments],
//                 results: [...newOnes, ...state.comments], // default mirror
//             }));
//         },

//         /* -------------------- FILTER -------------------- */
//         findAnswers: () => {
//             const { comments } = get();

//             const keywords = ["fix", "solution", "worked", "error"];

//             const results = comments
//                 .filter((c) =>
//                     keywords.some((k) =>
//                         c.text.toLowerCase().includes(k)
//                     )
//                 )
//                 .sort((a, b) => b.likes - a.likes);

//             set({ results });
//         },
//         goToComment: async (text: string) => {
//             const [tab] = await chrome.tabs.query({
//                 active: true,
//                 currentWindow: true,
//             });

//             if (!tab?.id) return;

//             await chrome.tabs.sendMessage(tab.id, {
//                 type: "SCROLL_TO_COMMENT",
//                 text,
//             });
//         },
//     };
// });


import { create } from "zustand";

// ✅ Match this with your component's expected type
type Comment = {
    id: string;
    text: string;
    likes: number;
    replies?: {
        id: string;
        text: string;
        likes: number;
    }[];
};

type State = {
    comments: Comment[];
    results: Comment[];
    query: string;
    isScanning: boolean;

    setQuery: (q: string) => void;

    startScan: () => Promise<void>;
    pauseScan: () => Promise<void>;
    resumeScan: () => Promise<void>;
    stopScan: () => Promise<void>;

    addCommentsBatch: (batch: Comment[]) => void;

    findAnswers: () => void;
    goToComment: (text: string) => Promise<void>;
};

export const useAppStore = create<State>((set, get) => {
    // 🔥 keep dedupe outside state (faster, avoids re-renders)
    const seen = new Set<string>();

    // 🔥 listen once for streaming data
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
        if (msg.type === "COMMENTS_BATCH") {
            get().addCommentsBatch(msg.data);
            sendResponse({ success: true });
            return true;
        }
    });

    return {
        comments: [],
        results: [],
        query: "",
        isScanning: false,

        setQuery: (query) => set({ query }),

        /* -------------------- START -------------------- */
        startScan: async () => {
            const { query } = get();

            const [tab] = await chrome.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (!tab?.id || !tab.url?.includes("youtube.com/watch")) {
                console.warn("⚠️ Open a YouTube video first");
                return;
            }

            seen.clear();
            set({
                comments: [],
                results: [],
                isScanning: true,
            });

            try {
                await chrome.tabs.sendMessage(tab.id, { type: "START", query });
            } catch (error) {
                console.error("Failed to start scan:", error);
                set({ isScanning: false });
            }
        },

        /* -------------------- PAUSE -------------------- */
        pauseScan: async () => {
            const [tab] = await chrome.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (!tab?.id) return;

            try {
                await chrome.tabs.sendMessage(tab.id, { type: "PAUSE" });
                set({ isScanning: false });
            } catch (error) {
                console.error("Failed to pause scan:", error);
            }
        },

        /* -------------------- RESUME -------------------- */
        resumeScan: async () => {
            const [tab] = await chrome.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (!tab?.id) return;

            try {
                await chrome.tabs.sendMessage(tab.id, { type: "RESUME" });
                set({ isScanning: true });
            } catch (error) {
                console.error("Failed to resume scan:", error);
            }
        },

        /* -------------------- STOP -------------------- */
        stopScan: async () => {
            const [tab] = await chrome.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (!tab?.id) return;

            try {
                await chrome.tabs.sendMessage(tab.id, { type: "STOP" });
                set({ isScanning: false });
            } catch (error) {
                console.error("Failed to stop scan:", error);
            }
        },

        /* -------------------- STREAM HANDLER -------------------- */
        addCommentsBatch: (batch) => {
            const newOnes: Comment[] = [];

            for (const c of batch) {
                if (seen.has(c.id)) continue;
                seen.add(c.id);
                newOnes.push(c);
            }

            if (newOnes.length === 0) return;

            set((state) => ({
                comments: [...newOnes, ...state.comments],
                results: [...newOnes, ...state.results],
            }));
        },

        /* -------------------- FILTER -------------------- */
        findAnswers: () => {
            const { comments } = get();

            const keywords = ["fix", "solution", "worked", "error"];

            const results = comments
                .filter((c) =>
                    keywords.some((k) =>
                        c.text.toLowerCase().includes(k)
                    )
                )
                .sort((a, b) => b.likes - a.likes);

            set({ results });
        },

        goToComment: async (text: string) => {
            const [tab] = await chrome.tabs.query({
                active: true,
                currentWindow: true,
            });

            if (!tab?.id) return;

            try {
                await chrome.tabs.sendMessage(tab.id, {
                    type: "SCROLL_TO_COMMENT",
                    text,
                });
            } catch (error) {
                console.error("Failed to scroll to comment:", error);
            }
        },
    };
});

// ✅ Export the type for use in components
export type { Comment };