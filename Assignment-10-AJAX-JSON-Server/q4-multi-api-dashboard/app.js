const BASE_URL = "http://localhost:3004";

const usersMetric = document.getElementById("usersMetric");
const ordersMetric = document.getElementById("ordersMetric");
const productsMetric = document.getElementById("productsMetric");
const warningBanner = document.getElementById("warningBanner");

function setSkeletonState() {
  warningBanner.classList.add("hidden");
  [usersMetric, ordersMetric, productsMetric].forEach((el) => {
    el.textContent = "";
    el.classList.add("skeleton");
  });
}

async function safeFetchCount(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    return { ok: true, count: Array.isArray(data) ? data.length : 0 };
  } catch (error) {
    return { ok: false, count: null, error: error.message };
  }
}

async function loadDashboard(simulateFailure = false) {
  setSkeletonState();

  const ordersEndpoint = simulateFailure
    ? `${BASE_URL}/nonexistent-orders-endpoint`
    : `${BASE_URL}/orders`;

  // Load all 3 endpoints simultaneously with Promise.all
  const [usersRes, ordersRes, productsRes] = await Promise.all([
    safeFetchCount(`${BASE_URL}/users`),
    safeFetchCount(ordersEndpoint),
    safeFetchCount(`${BASE_URL}/products`),
  ]);

  const entries = [
    { el: usersMetric, res: usersRes },
    { el: ordersMetric, res: ordersRes },
    { el: productsMetric, res: productsRes },
  ];

  let hasFailure = false;

  entries.forEach(({ el, res }) => {
    el.classList.remove("skeleton");
    if (res.ok) {
      el.textContent = res.count;
    } else {
      hasFailure = true;
      el.textContent = "N/A";
    }
  });

  if (hasFailure) {
    warningBanner.textContent = "Some data could not be loaded.";
    warningBanner.classList.remove("hidden");
  }
}

document.getElementById("reloadBtn").addEventListener("click", () => loadDashboard(false));
document.getElementById("simulateFailBtn").addEventListener("click", () => loadDashboard(true));

loadDashboard(false);
