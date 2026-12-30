# 🍞 react-stacked-toast

<!-- [![npm version](https://img.shields.io/npm/v/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast)
[![npm downloads](https://img.shields.io/npm/dm/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast)
[![npm license](https://img.shields.io/npm/l/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast) -->

https://github.com/nhanluongoe/react-stacked-toast/assets/42910096/ad5cf539-0c47-4afb-a39b-6594a5337860

<p align="center" style="font-size: 28px">
  When one toast is not enough, stack them up!
</p>

<p align="center">
  <a href="https://react-stacked-toast.vercel.app/">Live demo</a> ·
  <a href="https://react-stacked-toast.vercel.app/docs">Documentation</a>
</p>

## 🔥 Features

- 📦 **Stackable**: Notifications of any height stack up, then expand on hover or focus

- 🎯 **Simple**: Easy to use APIs with minimal setup

- 📍 **Flexible**: Six screen positions, with an optional close button and swipe to dismiss

- ⏳ **Promise-aware**: One toast follows a task from loading to success or error

- ♿ **Accessible**: Screen reader announcements, keyboard dismissal, and reduced motion support

- 🎨 **Customizable**: Bring your own icons, styles, and React content, or build a custom renderer with `useToast`

- 🪶 **Small**: Import the API and renderer separately with `react-stacked-toast/toast` and `react-stacked-toast/toaster`

## 🏃 Getting started

Using npm:

```console
npm i react-stacked-toast
```

Using yarn:

```console
yarn add react-stacked-toast
```

## 📚 Usage

### 1. Add the `Toaster` component to your application

```tsx
import { Toaster } from 'react-stacked-toast';

const App = () => {
  return (
    <>
      <Toaster position="bottom-right" closeButton swipeToDismiss />
      {/* Other components */}
    </>
  );
};
```

### 2. Use the `toast` api to create a toast anywhere in your application

```tsx
import { toast } from 'react-stacked-toast';

const Component = () => {
  const handleClick = () => {
    // Quickly make a toast
    toast('Here is your toast!');

    // Or need more customization
    toast({
      title: 'React Stacked Toast',
      description: 'Here is your toast!',
      icon: '🍞',
    });
  };

  return <button onClick={handleClick}>Show toast</button>;
};
```

## 🔧 API

### Toast types

```tsx
toast.success('Changes saved.');
toast.error('Upload failed.');
toast.warning('Your session expires soon.');
toast.loading('Loading your files…');
```

Each toast disappears after 3 seconds. Pass a `duration` in milliseconds to change that, or `Infinity` to keep it until dismissed.

### Follow a promise

The loading toast stays visible until the promise settles. The result then replaces it and starts its own timer.

```tsx
toast.promise(saveFile(), {
  loading: 'Saving…',
  success: (file) => `Saved ${file.name}`,
  error: (reason) => (reason instanceof Error ? reason.message : 'Save failed'),
});
```

### Update, dismiss, and remove

Every toast returns an ID, except `toast.promise`, which returns the original promise.

```tsx
const id = toast.loading({ title: 'Uploading…', duration: Infinity });

toast.update(id, { title: 'Uploaded', type: 'success', duration: 3000 });
toast.dismiss(id); // Fade out
toast.remove(id); // Remove immediately
```

Call `toast.dismiss()` or `toast.remove()` without an ID to clear the whole stack.

### `Toaster` props

| Prop             | Default   | Purpose                                                                                                                |
| ---------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| `position`       | `'right'` | `top` or `bottom` with `left`, `center`, or `right`, such as `bottom-right`. Short names like `right` use the top row. |
| `closeButton`    | `false`   | Show a dismiss button on each toast.                                                                                   |
| `swipeToDismiss` | `false`   | Dismiss with a horizontal swipe.                                                                                       |
| `toastOptions`   | `{}`      | Defaults for every toast, such as `duration`, `className`, `style`, and `toastLimit` (`3`).                            |

Hovering over the stack or focusing a control inside it expands the stack and pauses the timers. Press Escape to dismiss the focused toast.

### Custom rendering

Use the `useToast()` hook in place of `<Toaster />` to render notifications yourself. It returns `toasts`, `toast`, and `dismiss`.

TypeScript types, including `Toast`, `ToastOptions`, `ToastsOptions`, `ToastPosition`, and `ToasterProps`, are exported from the package root.

See the [full documentation](https://react-stacked-toast.vercel.app/docs) for every option and more examples.

## 🙏 Acknowledgements

This project is inspired by [react-hot-toast](https://github.com/timolins/react-hot-toast)

## 🪲 Report a bug or request a feature

If you find a bug or want to request a feature, please open an issue [here](https://github.com/nhanluongoe/react-stacked-toast/issues/new/choose)

## 🌟 Support

If you like this project, please consider giving it a star on GitHub. It's a huge encouragement for me. Thank you!

## 🪪 LICENSE

License under [MIT](./LICENSE)
