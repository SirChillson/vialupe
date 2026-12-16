// Keep the transcript separate from story state. Repeated work results
// share one log entry. Reading older lines never forces a jump to the end.
export function chat(root, recent, leave) {
  const history = root.querySelector("#history"),
    fold = root.querySelector("#fold");
  const filters = Array.from(
    root.querySelectorAll("#channels button:not(#fold)"),
  );
  let current = "All",
    last;
  // A phone-sized inventory hides the transcript. Browsers cannot scroll
  // an element without a layout box, so finish the scroll once it returns.
  let pending = false;
  const bottom = () => {
    pending = !history.clientHeight;
    if (!pending) history.scrollTop = history.scrollHeight;
  };
  new ResizeObserver(() => {
    if (pending) bottom();
  }).observe(history);
  function collapse(value) {
    root.classList.toggle("folded", value);
    fold.setAttribute("aria-expanded", !value);
    fold.title = value ? "Show chat" : "Minimize chat";
    fold.setAttribute("aria-label", fold.title);
    if (!value) bottom();
  }
  function select(channel) {
    current = channel;
    for (const b of filters)
      b.setAttribute("aria-pressed", b.textContent === current);
    for (const row of history.children)
      row.hidden = current !== "All" && row.dataset.channel !== current;
    collapse(false);
  }
  for (const b of filters)
    b.onclick = () => {
      leave();
      select(b.textContent);
    };
  fold.onclick = () => {
    leave();
    collapse(!root.classList.contains("folded"));
  };
  function say(text, name, channel = "Game", batch) {
    const atEnd =
      history.scrollHeight - history.scrollTop - history.clientHeight < 8;
    if (batch && last?.key === batch.key && last.channel === channel) {
      last.total += batch.quantity;
      last.row.textContent = batch.summary(last.total);
    } else {
      const row = document.createElement("div");
      row.dataset.channel = channel;
      row.hidden = current !== "All" && current !== channel;
      if (name) {
        const label = document.createElement("b");
        label.textContent = name + " · ";
        row.append(label);
      }
      row.append(text);
      history.append(row);
      if (history.children.length > 100) history.firstElementChild.remove();
      last = batch
        ? { key: batch.key, channel, row, total: batch.quantity }
        : null;
    }
    if (atEnd) bottom();
  }
  for (const line of recent) say(line, null, "Local");
  select("All");
  say("Welcome to Portus Debitum.");
  return { say, bottom };
}
