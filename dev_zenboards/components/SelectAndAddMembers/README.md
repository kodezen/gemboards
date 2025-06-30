# SelectAndAddMembers Component

The `SelectAndAddMembers` component is a reusable dropdown UI used for searching, listing, and selecting members in a WordPress Gutenberg-compatible React application. This component is styled using Chakra UI and supports dynamic positioning and customization based on context (`suffix`).

## ✨ Features

- Integrated search input to filter members
- Dynamic positioning based on `suffix` context
- Customizable appearance using Chakra UI
- Internationalization support via `@wordpress/i18n`
- Spinner loading state
- Avatar display with fallback support
- Works with external callbacks (`addAction`, `setSearchQuery`)

---

## 📦 Props

| Prop            | Type       | Default     | Description                                                                 |
|-----------------|------------|-------------|-----------------------------------------------------------------------------|
| `members`       | `array`    | `[]`        | List of member objects with `id`, `name`, and optional `avatar`            |
| `isOpen`        | `boolean`  | `false`     | Controls visibility (for external state handling)                          |
| `loading`       | `boolean`  | `false`     | Shows a spinner when set to `true`                                         |
| `setIsOpen`     | `function` | `() => {}`  | Callback function to close the modal/dropdown                              |
| `addAction`     | `function` | `() => {}`  | Callback invoked when a member is clicked                                  |
| `setSearchQuery`| `function` | `() => {}`  | Callback fired when the search input changes                               |
| `suffix`        | `string`   | `board-card`| Determines top positioning (e.g., `board-card`, `column-card`, `task-modal`)|

---

## 📐 Layout Behavior

The component appears absolutely positioned with a variable `top` offset depending on the `suffix` value:

- `board-card` → `350px`
- `column-card` → `244px`
- `task-modal` → `156px`
- `default` → `350px`

---

## 🖼 Member Object Shape

```js
{
  id: number | string,
  name: string,
  avatar?: string
}
