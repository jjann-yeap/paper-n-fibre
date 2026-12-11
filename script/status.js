
const STEPS = ["Order received", "Handcrafting", "Quality check", "Shipped", "Delivered"];

const SAMPLE_ORDERS = {
     "PF1234": {
        email: "demo@example.com",
        placed: "2026-12-05",
        eta: "2026-12-16",
        items: "Needle-felt Bunny, Origami Crane",
        stage: 1
    }
};

// Replace lookupOrder() with a real request to backend.
async function lookupOrder(number, email) {
    const o = SAMPLE_ORDERS[number.trim().toUpperCase()];
    return o && o.email === email.trim().toLowerCase() ? { number: number.trim().toUpperCase(), ...o } : null;
}

const form = document.getElementById("order-lookup");
const msg = document.getElementById("result-message");
const details = document.getElementById("result-details");

function renderSteps(stage) {
    document.getElementById("r-steps").innerHTML = STEPS.map((s, i) => {
        const done = i <= stage;
        const current = i === stage;
        return `<li class="d-flex align-items-center gap-2 ${done ? "" : "opacity-50"}">
                <span class="rounded-circle d-inline-block flex-shrink-0"
                    style="width:.9rem;height:.9rem;background:${done ? "var(--rust-600)" : "var(--gray-400)"}"></span>
                <span class="${current ? "fw-bold" : ""}">${s}</span>
                ${current ? '<span class="small ms-auto" style="color:var(--rust-600)">Current</span>' : ""}
                </li>`;
                    }).join("");
}

function fmt(d) {
    return new Date(d + "T00:00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    msg.hidden = false;
    details.hidden = true;
    msg.textContent = "Looking up your order…";

    const order = await lookupOrder(form.orderNumber.value, form.email.value);
    if (!order) {
        msg.textContent = "We couldn't find an order matching those details. Please check them and try again.";
        return;
    }

    document.getElementById("r-number").textContent = order.number;
    document.getElementById("r-date").textContent = fmt(order.placed);
    document.getElementById("r-eta").textContent = fmt(order.eta);
    document.getElementById("r-items").textContent = order.items;
    renderSteps(order.stage);

    msg.hidden = true;
    details.hidden = false;
});