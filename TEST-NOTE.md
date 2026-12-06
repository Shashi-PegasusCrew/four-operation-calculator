# Test Note — Four-Operation Calculator (Milestone 5)

## Project Name
Four-Operation Calculator (EdByte Milestone 5)

## Features Implemented
- **Two Numeric Input Fields**: Provides labelled inputs for First number (`#a`) and Second number (`#b`) accepting integers, decimals, and negative values (`type="number" step="any"`).
- **Four Mathematical Operations**: Implemented four explicit functions — `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, and `divide(a, b)` — dispatched through a `switch` statement on each button's `data-op` (`+`, `-`, `*`, `/`) without `eval()`.
- **Input Validation**:
  - Checks `input.validity.badInput` and `Number.isFinite()` to catch malformed or non-finite values and display `"Please enter valid numbers."`.
  - Checks trimmed strings (`rawA === '' || rawB === ''`) *before* calling `Number()` so blank inputs do not silently convert to `0`, displaying `"Please enter both numbers."`.
- **Division-by-Zero Protection**: Checks `numB === 0` in the `'/'` case before calling `divide(numA, numB)` and displays `"Cannot divide by zero."`.
- **Modern Responsive UI**: Centered white calculator card on a soft gradient background, indigo/blue accent buttons, active-operation highlight, clear result/error box (`#result`), and responsive layout on mobile (`375x667`) and desktop.

## Five Required Test Examples

| # | Inputs | Operation | Expected Result | Actual Result |
|---|--------|-----------|-----------------|---------------|
| 1 | `10` and `5` | Add (`+`) | `15` | `15` (`10 + 5 =`) — Passed |
| 2 | `10` and `5` | Subtract (`-`) | `5` | `5` (`10 - 5 =`) — Passed |
| 3 | `10` and `5` | Multiply (`*`) | `50` | `50` (`10 * 5 =`) — Passed |
| 4 | `10` and `5` | Divide (`/`) | `2` | `2` (`10 / 5 =`) — Passed |
| 5 | `10` and *(blank)* | Add (`+`) | `"Please enter both numbers."` | `"Please enter both numbers."` — Passed |

## Additional Boundary Tests Performed
- **Division by zero (`10` and `0`, Divide `/`)**: Displayed `"Cannot divide by zero."` in `#result` with error styling.
- **Malformed keyboard input (`e` and `--` typed into `#b`)**: Triggered `validity.badInput` and displayed `"Please enter valid numbers."`.
- **Non-finite overflow input (`1e309` typed into `#b`)**: Caught by `!Number.isFinite(numB)` and displayed `"Please enter valid numbers."`.
- **Decimals and negative numbers (`-4.5` and `2`, Multiply `*`)**: Calculated and displayed `-9` (`-4.5 * 2 =`).
- **Mobile responsiveness & console errors (`375x667`)**: Verified zero horizontal overflow and zero JavaScript console or page errors.

## One Thing Learned
Checking `input.value.trim() === ''` and `input.validity.badInput` *before* calling `Number()` is essential for `<input type="number">` fields: `Number('')` evaluates to `0`, and browsers also return `""` when a user types invalid characters like `e` or `--`, so checking `badInput` first lets us distinguish blank fields from invalid numeric input.
