// Mount snippet for script.jsx / App.tsx
const [mascotEnabled, setMascotEnabled] = useState(() => localStorage.getItem('mascotEnabled') !== 'false');
const [mascotCharId, setMascotCharId] = useState(() => localStorage.getItem('mascotCharId') || 'yumiella');

// Render inside your root App JSX:
// <FloatingAnimeMascot
//   enabled={mascotEnabled}
//   characterId={mascotCharId}
//   onSelectCharacter={setMascotCharId}
// />
