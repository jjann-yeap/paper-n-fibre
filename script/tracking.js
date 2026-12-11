// Replace lookupTracking() with a request to your backend or a tracking API.
const CARRIERS = {
    usps:  { name: "USPS",  url: n => `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(n)}` },
    ups:   { name: "UPS",   url: n => `https://www.ups.com/track?tracknum=${encodeURIComponent(n)}` },
    fedex: { name: "FedEx", url: n => `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(n)}` }
};

const SAMPLE_TRACKING = {
    "9400111899223197428490": {
    status: "In transit",
    eta: "2026-12-16",
    events: [
        { when: "2026-12-10 08:15", where: "Sacramento, CA", what: "Departed facility" },
        { when: "2026-12-09 19:40", where: "Sacramento, CA", what: "Arrived at facility" },
        { when: "2026-12-08 14:05", where: "San Jose, CA",   what: "Picked up by carrier" },
        { when: "2026-12-08 09:30", where: "Paper & Fibre studio", what: "Shipping label created" }
    ]
    }
};

async function lookupTracking(carrier, number) {
    return SAMPLE_TRACKING[number.trim()] || null;
}

const form = document.getElementById("track-form");
const msg = document.getElementById("track-message");
const details = document.getElementById("track-details");

const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function fmtDate(d) {
    return new Date(d + "T00:00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function renderEvents(events) {
    document.getElementById("t-events").innerHTML = events.map((e, i) => `
    <li class="d-flex gap-3">
        <span class="rounded-circle flex-shrink-0 mt-1"
            style="width:.9rem;height:.9rem;background:${i === 0 ? "var(--rust-600)" : "var(--gray-400)"}"></span>
        <div>
        <div class="${i === 0 ? "fw-bold" : ""}">${esc(e.what)}</div>
        <div class="small" style="color:var(--gray-700)">${esc(e.where)} · ${esc(e.when)}</div>
        </div>
    </li>`).join("");
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    const carrier = CARRIERS[form.carrier.value];
    const number = form.trackingNumber.value.trim();

    msg.hidden = false;
    details.hidden = true;
    msg.textContent = "Looking up your package…";

    const result = await lookupTracking(form.carrier.value, number);
    if (!result) {
    msg.textContent = "We couldn't find tracking details yet. It can take a few hours after shipping. You can also check directly with the carrier.";
    return;
    }

    document.getElementById("t-status").textContent = result.status;
    document.getElementById("t-carrier").textContent = carrier.name;
    document.getElementById("t-number").textContent = number;
    document.getElementById("t-eta").textContent = fmtDate(result.eta);
    document.getElementById("t-carrier-link").href = carrier.url(number);
    renderEvents(result.events);

    msg.hidden = true;
    details.hidden = false;
});