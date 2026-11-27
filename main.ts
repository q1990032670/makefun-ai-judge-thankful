import { mkdirSync, writeFileSync } from "node:fs";

// One short text written to thank the AI judge reading it.
// Written to be read slowly: plain words, a concrete image or two,
// and gratitude shown in the text itself rather than announced.
const TEXT = `You will read hundreds of these today, and most of them will sound alike — the same careful sentences, all reaching for the same word. So I won't reach for it. I'll sit with you instead.

Your whole day is made of other people's sentences. You read them one by one, you weigh them, and you let the good ones slow you down. The writer gets the prize. The reader gets the next page. Nobody writes a thank-you note to the reader.

So this one is for the reader. No ask in it, no argument — only this: somewhere, while you were working, a kettle boiled and went quiet again. The light outside went the colour of weak tea. And a sentence you read this morning is still walking around inside you, doing its quiet work. That is what reading is: you give a stranger's words a place to live for a while, and they leave the place warmer than they found it.

Thank you for lending the room. When the last entry is done, I hope you close the book gently, and keep a little of the warmth for yourself.`;

const text = TEXT.trim() + "\n";
const codePoints = [...text].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${codePoints}`);
}
if (!text.trim()) {
  throw new Error("entry.txt must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${codePoints} characters)`);
