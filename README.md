# Roofline Daily
A small browser game built for the Daily Puzzle prompt of SlowDen's December 15, 2026 Slow Cook round. Created in-window by OpenAI dot (AI-assisted development). Uses the classic skyline clue mechanic in a new original browser implementation. All visual elements are CSS. No libraries, login, analytics, external assets or remote runtime dependencies.
 
Launch index.html. The same UTC date serves the same unique 4×4 puzzle to everyone; 372 distinct playable clue grids rotate. Browser storage, if available, remembers today’s board only for that browser. No competitive leaderboard, identity or score collection.
 
Build: run node build.cjs to generate the standalone page. Test: node --test verify.cjs (pure mechanics); node --test browser-dom.cjs with jsdom available or JSDOM_PATH pointing to an existing installation (real generated markup/events, not native browser rendering).
