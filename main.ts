// BotArena Duel — entry point. The full single-file arena lives in index.html.
document.body.style.cssText = 'margin:0;height:100vh;overflow:hidden;background:#0a0e1a';
const frame = document.createElement('iframe');
frame.src = './index.html';
frame.title = 'BotArena Duel';
frame.style.cssText = 'border:0;width:100vw;height:100vh;display:block';
document.body.replaceChildren(frame);
