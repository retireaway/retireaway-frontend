# Production Firebase Checklist

## 1. Environment Guard for Auth Emulator
In `src/lib/firebase/index.ts`, the emulator connection must be guarded so it doesn't run in production:
```typescript
if (import.meta.env.DEV) {
  Auth.connectAuthEmulator(auth, "http://127.0.0.1:9099");
}
```

## 2. Dynamic ActionCodeSettings URL
In `src/lib/firebase/index.ts` (`sendLink`), the URL must not be hardcoded to `localhost`, otherwise production magic links will break:
```typescript
const settings: Auth.ActionCodeSettings = {
  url: `${globalThis.location.origin}/auth/verify`,
  handleCodeInApp: true,
};
```

## 3. Prevent React 18+ Strict Mode Double-Submit
In `src/app/auth/verify/index.tsx`, the `useEffect` auto-submits. Strict mode runs effects twice, which will fail `signInWithEmailLink` on the second run (`auth/invalid-action-code`).
**Fix:** Use a ref to track if submission has started.
```tsx
const hasSubmitted = React.useRef(false);

React.useEffect(() => {
  if (email === undefined || hasSubmitted.current) return;
  
  hasSubmitted.current = true;
  formRef.current?.requestSubmit();
}, [email]);
```

## 4. Parse Firebase Error Codes in Verify
In `src/app/auth/verify/index.tsx`, parse `error.code === 'auth/invalid-action-code'` and display a specific message to the user telling them the link is expired/already used, rather than a generic "Something went wrong".
