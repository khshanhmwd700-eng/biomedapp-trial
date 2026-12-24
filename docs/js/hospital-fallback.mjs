export function renderHospitalFallback(container, units) {
  const doc = container.ownerDocument;
  function make(tag, text) {
    const element = doc.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  container.replaceChildren(...units.map(([name, station, , scenario, right, wrong, reason], index) => {
    const room = make("details");
    const summary = make("summary", name);
    summary.append(make("span", station));
    const body = make("div");
    const feedback = make("output");
    feedback.setAttribute("role", "status");
    const options = make("div");
    options.className = "fallbackOptions";
    const choices = [[right, true], [wrong, false]];
    if (index % 2) choices.reverse();
    for (const [caption, correct] of choices) {
      const button = make("button", caption);
      button.type = "button";
      button.addEventListener("click", () => {
        feedback.textContent = correct ? "صحيح. " + reason : "جرّب مرة ثانية. " + reason;
      });
      options.append(button);
    }
    body.append(make("p", scenario), options, feedback);
    room.append(summary, body);
    return room;
  }));
}
