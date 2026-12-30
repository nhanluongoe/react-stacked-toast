# 🍞 react-stacked-toast

<!-- [![npm version](https://img.shields.io/npm/v/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast)
[![npm downloads](https://img.shields.io/npm/dm/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast)
[![npm license](https://img.shields.io/npm/l/react-stacked-toast.svg?style=flat-square)](https://www.npmjs.com/package/react-stacked-toast) -->

https://github.com/nhanluongoe/react-stacked-toast/assets/42910096/ad5cf539-0c47-4afb-a39b-6594a5337860

<p align="center" style="font-size: 28px">
  When one toast is not enough, stack them up!
</p>

## 🔥 Features

- 📦 **Stackable**: Toast notifications are able to stack up on top of each other

- 🎯 **Simple**: Easy to use APIs with minimal setup

- 🎨 **Customizable**: You can customize the toast notification by passing a React component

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

Use the returned ID to update, dismiss, or immediately remove a notification.

```tsx
const id = toast.loading({ title: 'Uploading…', duration: Infinity });
toast.update(id, { title: 'Uploaded', type: 'success', duration: 3000 });
// toast.dismiss(id) fades out one toast. toast.remove(id) removes it immediately.
```

For asynchronous work, `toast.promise` keeps the loading toast visible until the promise settles.

```tsx
toast.promise(saveFile(), {
  loading: 'Saving…',
  success: (file) => `Saved ${file.name}`,
  error: (reason) => (reason instanceof Error ? reason.message : 'Save failed'),
});
```

Choose a top or bottom position with left, center, or right alignment. Short names such as `right` still select the top row. Hover or focus a control to expand the stack and pause the timers. Escape dismisses the focused notification.

For custom rendering, use the exported `useToast()` hook in place of `<Toaster />`. It returns `toasts`, `toast`, and `dismiss`. TypeScript consumers can import `Toast`, `ToastOptions`, `ToastsOptions`, `ToastPosition`, and `ToasterProps` from the package root.

Full documentation can be found here on [react-stacked-toast](https://react-stacked-toast.vercel.app/).

## 🙏 Acknowledgements

This project is inspired by [react-hot-toast](https://github.com/timolins/react-hot-toast)

## 🪲 Report a bug or request a feature

If you find a bug or want to request a feature, please open an issue [here](https://github.com/nhanluongoe/react-stacked-toast/issues/new/choose)

## 🌟 Support

If you like this project, please consider giving it a star on GitHub. It's a huge encouragement for me. Thank you!

## 🪪 LICENSE

License under [MIT](./LICENSE)
