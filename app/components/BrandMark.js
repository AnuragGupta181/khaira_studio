// The Khaira Digital Solutions symbol, the Pixel K: a vector stem and arm whose leg resolves into two pixels.
// Masters and lockups live in brand/. The stem takes the text colour; the pixels take the brand blue
// (a lighter blue on dark grounds, see globals.css).
export default function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M22 28h42v200H22zM76 128 176 28h58L134 128z" />
      <path className="brand-mark__px" d="M130 136h46v46h-46zM188 182h46v46h-46z" />
    </svg>
  );
}
