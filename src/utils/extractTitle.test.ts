import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { extractTitles } from "./extractTitle";

// Email bodies below follow the structure of real order emails
// (names and addresses replaced with made-up ones).

describe("extractTitles — product next to price/quantity", () => {
  test("Apple: product line directly above its price", () => {
    const body = [
      "Items to be Delivered to Ravi Kumar",
      "Shipment 1:",
      "Delivery: Tomorrow by Express Delivery",
      "Mac mini with M6 chip",
      "₹112900.00",
      "1",
      "₹112900.00",
      "Subtotal :",
      "₹112900.00Free Delivery :₹0.00",
      "Total charged today",
      ":₹112900.00",
    ].join("\n");
    assert.deepEqual(extractTitles(body), ["Mac mini with M6 chip"]);
  });

  test("boAt: product name split over two lines above 'Quantity'", () => {
    const body = ["Order Summary", "Airdopes", "Supreme", "Quantity: 1", "Color: Classic Black", "₹999", "Shipping", "Fee: ₹0", "Total", "₹884"].join("\n");
    assert.deepEqual(extractTitles(body), ["Airdopes Supreme"]);
  });

  test("Myntra: size/colour lines between product and price are skipped", () => {
    const body = ["Item(s) Delivered", "Typographic Print Polo T-Shirt", "Size SQty 1Colour Navy Blue", "Price ₹450.0", "Sub Total ₹450.0"].join("\n");
    assert.deepEqual(extractTitles(body), ["Typographic Print Polo T-Shirt"]);
  });

  test("several items in one order", () => {
    const body = ["Men Straight Fit Jeans", "Qty: 1", "₹750", "Men Colour-block Polo Regular Fit T-Shirt", "Qty: 1", "₹349"].join("\n");
    assert.deepEqual(extractTitles(body), ["Men Straight Fit Jeans", "Men Colour-block Polo Regular Fit T-Shirt"]);
  });

  test("strips a trailing '× 1' quantity", () => {
    const body = ["Power Play Nxt Beard Trimmer × 1", "If you have any questions, reply to this email or"].join("\n");
    assert.deepEqual(extractTitles(body), ["Power Play Nxt Beard Trimmer"]);
  });

  test("keeps product names that start with a lowercase brand prefix", () => {
    assert.deepEqual(extractTitles("iPhone 15 Silicone Case\nQty: 1\n₹2,900"), ["iPhone 15 Silicone Case"]);
  });
});

describe("extractTitles — no product in the email", () => {
  test("only an order total → no title rather than a wrong one", () => {
    const body = ["DATE PLACED :", "February 19, 2026", "ORDER TOTAL :", "Rs. 3,499.00", "SHIPPING ADDRESS :", "Ravi Kumar", "Near Bus Stand", "Hyderabad", "United States", "Removed Items", "© 2026 | Duke & D’Or"].join("\n");
    assert.deepEqual(extractTitles(body), []);
  });

  test("names, addresses, footers and prices never become titles", () => {
    const body = [
      "SHIPPING ADDRESS :",
      "Madhapur Hyderabad,500081 HYDERABAD TS,India",
      "Kumar,12-3-456/78 Lake View Colony, Near Bus Stand,",
      "Dear Ravi,",
      "Here are all the details:",
      "For any order or shipping",
      "Customer Information",
      "No longer wish to receive these emails?",
      "contact us at someone@example.com",
      "Rs. 3,499.00",
    ].join("\n");
    assert.deepEqual(extractTitles(body), []);
  });
});

describe("extractTitles — from the subject line", () => {
  test("Amazon-style 'Shipped: \"…\"' subject", () => {
    assert.deepEqual(extractTitles("", 'Shipped: "boAt Airdopes 141 Bluetooth Earbuds" and 1 more item'), ["boAt Airdopes 141 Bluetooth Earbuds"]);
  });

  test("Flipkart-style 'Your order for … has been placed'", () => {
    assert.deepEqual(extractTitles("", "Your Order for Noise ColorFit Pro 4 Smartwatch has been successfully placed"), ["Noise ColorFit Pro 4 Smartwatch"]);
  });
});

// A pharmacy order laid out as a table (MedPlus): column headings, then each
// item as name, two counts, MRP, discount and total.
describe("extractTitles — table of items", () => {
  const body = [
    "Product Name", "Qty (Packs)", "Qty (Units)", "MRP (Packs)", "Discount", "Total",
    "AKURIT 3 TAB", "2", "20", "Rs. 56.95", "Rs. 11.39 (10%)", "Rs. 113.90",
    "CLINDAC A 1% 20GM GEL", "1", "1", "Rs. 225", "Rs. 22.50 (10%)", "Rs. 225.00",
    "Cart Total:", "Rs. 338.90", "Delivery Charges:", "Rs. 20.00", "Grand Total:", "Rs. 681.27",
  ].join("\n");

  test("takes each item name, never the column heading", () => {
    assert.deepEqual(extractTitles(body), ["AKURIT 3 TAB", "CLINDAC A 1% 20GM GEL"]);
  });
});

describe("extractTitles — headings above the first item", () => {
  test("keeps the dish and drops the Quantity / Price headings", () => {
    const body = ["Item Name", "Quantity", "Price", "Butter Chicken Rice Box", "1", "₹ 121"].join("\n");
    assert.deepEqual(extractTitles(body), ["Butter Chicken Rice Box"]);
  });
});

describe("extractTitles — price label on its own line", () => {
  test("takes the item name, not the size and price lines under it (AJIO)", () => {
    const body = [
      "Checked Shirt with Patch Pocket", "Size 39 Qty 1 Colour Black", "Price ₹", "₹349.00",
      "Men Self-Weaved Slim Fit Shirt", "Size 39 Qty 1 Colour Black", "Price ₹", "₹324.00",
      "Sub Total ₹673.00",
    ].join("\n");
    assert.deepEqual(extractTitles(body), ["Checked Shirt with Patch Pocket", "Men Self-Weaved Slim Fit Shirt"]);
  });
});
