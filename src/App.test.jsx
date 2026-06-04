import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect } from "vitest";
import App from "./App";

//Testcases:

// Test case to verify the main products heading is displayed correctly
test("renders products heading", async () => {
  render(<App />);

  // Wait until the element with text matching 'Products' is rendered on the screen
  const heading = await screen.findByText(/Products/i);

  // Assert that the heading exists in the document flow
  expect(heading).toBeInTheDocument();
});

// Test case to verify the cart heading exists inside the sliding drawer
test("renders cart heading", async () => {
  render(<App />);

  // Locate the cart heading by its accessibility role and name attribute
  const cartHeading = await screen.findByRole("heading", { name: "Cart" });

  // Assert that the cart heading is mounted correctly
  expect(cartHeading).toBeInTheDocument();
});

// Test case to verify adding an item to the cart displays a 'Remove' button
test("adds item to cart", async () => {
  render(<App />);

  // Find all "Add To Cart" buttons once products are fetched and rendered
  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Simulate user clicking the first product's "Add To Cart" button
  await userEvent.click(buttons[0]);

  // Wait for the "Remove" button to appear in the DOM
  const removeButton = await screen.findByText(/Remove/i);

  // Assert that the item was successfully added to the cart
  expect(removeButton).toBeInTheDocument();
});

// Test case to verify that clicking the plus button increments item quantity in the cart
test("increases quantity", async () => {
  render(<App />);

  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Add the first product to the cart
  await userEvent.click(buttons[0]);

  // Find the plus button in the cart item controls
  const plusButton = await screen.findByText("+");

  // Click the plus button to increment quantity
  await userEvent.click(plusButton);

  // Assert that the quantity text content updates to "2"
  expect(screen.getByTestId("item-quantity")).toHaveTextContent("2");
});

// Test case to verify that clicking the minus button decrements item quantity in the cart
test("decreases quantity", async () => {
  render(<App />);

  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Add the first product to the cart
  await userEvent.click(buttons[0]);

  // Find and click the plus button to make quantity 2
  const plusButton = await screen.findByText("+");
  await userEvent.click(plusButton);

  // Find and click the minus button to decrement quantity
  const minusButton = await screen.findByText("-");
  await userEvent.click(minusButton);

  // Assert that the quantity updates back to "1"
  expect(screen.getByTestId("item-quantity")).toHaveTextContent("1");
});

// Test case to verify that clicking 'Remove' deletes the item completely from the cart
test("removes item from cart", async () => {
  render(<App />);

  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Add the first product
  await userEvent.click(buttons[0]);

  // Click the remove button
  const removeButton = await screen.findByText(/Remove/i);
  await userEvent.click(removeButton);

  // Assert that the empty cart message is displayed
  const emptyCart = await screen.findByText(/Cart is Empty/i);
  expect(emptyCart).toBeInTheDocument();
});

// Test case to verify that the total section is calculated and displayed
test("calculates total price", async () => {
  render(<App />);

  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Add first product to cart
  await userEvent.click(buttons[0]);

  // Find the total section text
  const totalText = await screen.findByText(/Total/i);

  // Assert that the total section is visible
  expect(totalText).toBeInTheDocument();
});

// Test case to verify that adding the same item twice increases quantity instead of adding a new row
test("adds existing item to cart (increases quantity)", async () => {
  render(<App />);

  const buttons = await screen.findAllByRole("button", {
    name: /Add To Cart/i,
  });

  // Click the same product twice
  await userEvent.click(buttons[0]);
  await userEvent.click(buttons[0]);

  // The quantity displayed for the cart item should now be 2
  expect(screen.getByTestId("item-quantity")).toHaveTextContent("2");
});

// Test case to verify that the cart drawer opens and closes when clicking the toggle button
test("toggles cart drawer visibility", async () => {
  render(<App />);

  const cartButton = screen.getByRole("button", { name: /Toggle Cart/i });
  const cartDrawer = screen.getByRole("heading", { name: "Cart" }).closest(".cart-section");

  // Should start closed (no "open" class)
  expect(cartDrawer).not.toHaveClass("open");

  // Click to open
  await userEvent.click(cartButton);
  expect(cartDrawer).toHaveClass("open");

  // Click to close
  await userEvent.click(cartButton);
  expect(cartDrawer).not.toHaveClass("open");
});

// Test case to verify that the cart drawer closes when clicking the background overlay
test("closes cart drawer when clicking the backdrop", async () => {
  render(<App />);

  const cartButton = screen.getByRole("button", { name: /Toggle Cart/i });
  const cartDrawer = screen.getByRole("heading", { name: "Cart" }).closest(".cart-section");

  // Open the drawer first
  await userEvent.click(cartButton);
  expect(cartDrawer).toHaveClass("open");

  // Find the backdrop overlay element and click it
  const backdrop = document.querySelector(".cart-backdrop");
  await userEvent.click(backdrop);

  // Assert that the drawer is closed
  expect(cartDrawer).not.toHaveClass("open");
});

// Test case to verify that the cart drawer closes when clicking the "X" close button inside it
test("closes cart drawer when clicking the close button", async () => {
  render(<App />);

  const cartButton = screen.getByRole("button", { name: /Toggle Cart/i });
  const cartDrawer = screen.getByRole("heading", { name: "Cart" }).closest(".cart-section");

  // Open the drawer first
  await userEvent.click(cartButton);
  expect(cartDrawer).toHaveClass("open");

  // Find and click the close drawer button inside the drawer header
  const closeButton = screen.getByRole("button", { name: /Close Cart/i });
  await userEvent.click(closeButton);

  // Assert that the drawer is closed
  expect(cartDrawer).not.toHaveClass("open");
});