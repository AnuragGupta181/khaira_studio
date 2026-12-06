// Photo credits for the stand-in photographs on the homepage, read from the
// licence data the design kit saved next to the files.
import credits from "@/public/assets/img/credits.json";
import { PROCESS } from "@/lib/site";

export const metadata = {
  title: "Photo credits",
  description: "Sources and licences of the photographs used on the Khaira Digital Solutions website.",
  alternates: { canonical: "/credits" },
};

// Every photograph id the homepage shows.
const USED = new Set([
  "f61740057",
  "f62049414",
  ...PROCESS.map((c) => c.img.replace("photo-", "")),
]);

const entries = (credits.photos || []).filter((c) => USED.has(c.id));

export default function CreditsPage() {
  return (
    <main id="top" style={{ padding: "calc(var(--nav) + var(--s-8)) 0 var(--s-9)" }}>
      <div className="wrap stack-6">
        <h1>Photo credits</h1>
        <p>
          The photographs on this site come from Wikimedia Commons under the licences below. Product screens of
          CityWeaver and Write Here are our own. Product names and logos are trademarks of their owners.
        </p>
        <p>
          Service icons are by{" "}
          <a className="link" href="https://icons8.com" rel="noopener">
            Icons8
          </a>
          . The illustrations are our own, drawn by Khaira Digital Solutions.
        </p>
        <ul className="rows">
          {entries.map((c) => (
            <li key={c.id}>
              <span className="rows__name">
                <a className="link" href={c.page} rel="noopener">{c.alt}</a>
              </span>
              <p>
                {c.by}, <a href={c.licenceUrl} rel="noopener license">{c.licence}</a>, via Wikimedia Commons
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
