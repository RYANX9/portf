import VoxArt from "@/components/VoxArt";
import OpenCertificate from "@/components/OpenCertificate";

export const metadata = {
  title: "Publications, Ahmed Messaad",
  description:
    "One presentation at ICSTEM 2023 in Istanbul, shown on an ISER certificate. The award and the paper are not verified.",
};

export default function PublicationsPage() {
  return (
    <div className="wrap">
      <section className="page-head">
        <h1 className="display">Publications</h1>
      </section>

      <article className="pub">
        <div className="pub-pic">
          <div className="tile">
            <VoxArt slug="airm-brain-tumor-mri-classification" />
          </div>
        </div>
        <div className="pub-text">
          <p className="pub-year">2023</p>
          <h2 className="pub-title">
            Helping System for Brain Disease Diagnosis Using Deep Learning
          </h2>
          <dl className="facts stack">
            <div><dt>Event</dt><dd>International Conference on Science, Technology, Engineering and Management (ICSTEM 2023), Istanbul, Turkey</dd></div>
            <div><dt>Dates</dt><dd>3 to 7 December 2023, as printed on the certificate</dd></div>
            <div><dt>Paper ID</dt><dd>IS-STEMISTAN-061223-17466</dd></div>
            <div><dt>Issuer</dt><dd>International Society for Engineers and Researchers (ISER)</dd></div>
            <div><dt>Presentation</dt><dd>Shown on the ISER certificate.</dd></div>
            <div><dt>Award</dt><dd>Named two ways in my sources: Best Presentation Award, and Outstanding Research Presentation Award. Not on the certificate. Not independently verified.</dd></div>
            <div><dt>Paper</dt><dd>Content and proceedings are not in the record for this site. Not independently verified.</dd></div>
          </dl>
          <OpenCertificate className="btn" />
        </div>
      </article>

      <p className="pub-note">
        Papers will be listed here as they are accepted or published.
      </p>
    </div>
  );
}
