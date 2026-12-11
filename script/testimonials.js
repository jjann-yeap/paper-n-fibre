// Placeholder reviews: replace with real customer testimonials.
const TESTIMONIALS = [
    { name: "Customer Name", category: "Amigurumi", rating: 5, date: "2026-11-20",
    text: "The crocheted bunny was even cuter in person. The stitching is so neat, and my niece hasn't put it down." },
    { name: "Customer Name", category: "Origami", rating: 5, date: "2026-11-08",
    text: "We used the paper crane set as wedding favors and guests loved them. Each one was folded perfectly." },
    { name: "Customer Name", category: "Needle Felt", rating: 5, date: "2026-10-27",
    text: "They felted a tiny version of our dog, and it looks just like him. A very thoughtful gift." },
    { name: "Customer Name", category: "Crepe Flower", rating: 5, date: "2026-10-12",
    text: "The bouquet looked so real. It's still on our table months later and the colors haven't faded." },
    { name: "Customer Name", category: "Papier-Mâché", rating: 4, date: "2026-09-30",
    text: "Beautiful, sturdy piece with lovely detail. Shipping took a little longer, but the packaging was great." },
    { name: "Customer Name", category: "Pepakura", rating: 5, date: "2026-09-14",
    text: "The paper sculpture was crisp and clean. We got lots of compliments when we displayed it." }
];

// Sanitizes strings to prevent Cross-Site Scripting (XSS) before injecting them into the DOM.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));

// Converts a numeric rating (1–5) into filled (★) and empty (☆) star characters.
const stars = n => {
    const range = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
    return "★".repeat(range) + "☆".repeat(5 - range);
};

// Parses a YYYY-MM-DD string in local time (avoiding UTC off-by-one timezone bugs) and formats it nicely (e.g., Nov 20, 2026).
const fmt = d => new Date(d + "T00:00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

const grid = document.getElementById("testimonial-grid");
const empty = document.getElementById("no-results");
const filter = document.getElementById("category-filter");

function render() {
    const cat = filter.value;
    const list = TESTIMONIALS.filter(t => cat === "all" || t.category === cat);

    grid.innerHTML = list.map(t => `
    <div class="col-12 col-md-6 col-lg-4">
        <figure class="card h-100 p-4 mb-0">
        <div class="mb-2" style="color:var(--rust-600)" role="img" aria-label="${t.rating} out of 5 stars">${stars(t.rating)}</div>
        <blockquote class="card-content mb-3">${esc(t.text)}</blockquote>
        <figcaption class="mt-auto">
            <b class="d-block">${esc(t.name)}</b>
            <span class="small" style="color:var(--gray-700)">${esc(t.category)} · ${fmt(t.date)}</span>
        </figcaption>
        </figure>
    </div>`).join("");

    empty.hidden = list.length > 0;
}

if (filter && grid && empty) {
    filter.addEventListener("change", render);
    render();
}

// Replace with a real submission to your backend or form service.
const form = document.getElementById("testimonial-form");
const status = document.getElementById("form-status");

if (form && status) {
    form.addEventListener("input", () => { status.hidden = true; });
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        form.classList.add("was-validated");
        if (!form.checkValidity()) return;

        status.hidden = false;
        status.textContent = "Thank you! Your testimonial has been received and will appear once reviewed.";
        form.reset();
        form.classList.remove("was-validated");
    });
}
