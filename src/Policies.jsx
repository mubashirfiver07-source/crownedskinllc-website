import { COMPANY } from "./config.js";

const UPDATED = "December 9, 2026";

const P = ({ h, children }) => (
  <section>
    <h2>{h}</h2>
    {children}
  </section>
);

function Privacy() {
  return (
    <>
      <P h="Who we are">
        <p>{COMPANY.name} ("we", "us") is a {COMPANY.state} limited liability company that provides e-commerce marketplace services. This policy explains what personal information we collect through {COMPANY.domain} and how we use it.</p>
      </P>
      <P h="Information we collect">
        <ul>
          <li><b>Information you give us:</b> your name, email address, phone number, business details and anything you write in our contact form, chatbot or emails.</li>
          <li><b>Account information you share for our services:</b> marketplace account details, product information and documents you choose to give us so we can set up or manage your stores.</li>
          <li><b>Technical information:</b> basic data your browser sends, such as IP address, browser type, pages visited and the time of your visit, collected by our hosting provider for security and performance.</li>
        </ul>
      </P>
      <P h="How we use it">
        <ul>
          <li>To reply to enquiries and provide the services you request.</li>
          <li>To send invoices, service updates and reports.</li>
          <li>To keep our website secure and working properly.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </P>
      <P h="Sharing">
        <p>We share information only with service providers that help us run our business (for example website hosting, email and payment processors), with marketplaces when needed to provide a service you asked for, or when the law requires it.</p>
      </P>
      <P h="Cookies">
        <p>Our website does not use advertising or tracking cookies. Our hosting provider may use essential technical logs to keep the site running.</p>
      </P>
      <P h="How long we keep data">
        <p>We keep enquiry and client records for as long as needed to provide services and meet legal requirements, then delete or anonymize them.</p>
      </P>
      <P h="Your choices">
        <p>You can ask us to access, correct or delete your personal information, or to stop sending you messages, by emailing {COMPANY.email}. Depending on where you live, you may have additional rights under local law.</p>
      </P>
      <P h="Children">
        <p>Our services are for businesses and are not directed at anyone under 18.</p>
      </P>
      <P h="Changes">
        <p>We may update this policy. The date at the top shows when it last changed.</p>
      </P>
    </>
  );
}

function Terms() {
  return (
    <>
      <P h="Agreement">
        <p>These terms govern your use of {COMPANY.domain} and the services provided by {COMPANY.name}. By using the website or our services, you agree to them.</p>
      </P>
      <P h="Our services">
        <p>We provide setup, listing, advertising and management services for online marketplaces such as TikTok Shop, Amazon, Walmart and eBay. The exact scope, price and timeline for each client are set out in a quote or invoice.</p>
      </P>
      <P h="Your responsibilities">
        <ul>
          <li>Give accurate information and documents.</li>
          <li>Only sell products you have the legal right to sell, and that do not infringe anyone's trademarks, copyrights or other rights.</li>
          <li>Follow each marketplace's policies. You remain the owner of, and responsible for, your seller accounts.</li>
        </ul>
        <p>We may refuse or stop work that we believe breaks a law or a marketplace policy.</p>
      </P>
      <P h="No guarantees">
        <p>Marketplaces make their own decisions about account approval, listings and sales. We do not guarantee account approval, rankings, sales or specific results.</p>
      </P>
      <P h="Fees and payment">
        <p>Fees are shown on your quote or invoice. One-time services are paid in advance. Monthly plans are billed each month in advance and continue until cancelled. Advertising spend paid to marketplaces is separate from our fees.</p>
      </P>
      <P h="Cancellation">
        <p>You can cancel a monthly plan with 30 days' written notice to {COMPANY.email}. Refunds are covered by our Refund Policy.</p>
      </P>
      <P h="Intellectual property">
        <p>Website content and branding belong to {COMPANY.name}. Listings, images and copy we create for you become yours once paid for in full.</p>
      </P>
      <P h="Limitation of liability">
        <p>To the extent the law allows, {COMPANY.name} is not liable for indirect or consequential losses, including lost sales or account suspensions decided by a marketplace. Our total liability for any claim is limited to the fees you paid us in the three months before the claim.</p>
      </P>
      <P h="Governing law">
        <p>These terms are governed by the laws of the State of {COMPANY.state}, USA.</p>
      </P>
      <P h="Contact">
        <p>{COMPANY.name}, {COMPANY.address}. Email: {COMPANY.email}</p>
      </P>
    </>
  );
}

function Refund() {
  return (
    <>
      <P h="One-time services (Starter)">
        <ul>
          <li>Full refund if you cancel before we start work.</li>
          <li>Once work has started, we refund the part of the work not yet done.</li>
          <li>No refund after the setup has been delivered.</li>
        </ul>
      </P>
      <P h="Monthly plans (Growth and Multi-channel)">
        <ul>
          <li>You can cancel with 30 days' notice. You are billed for the notice period, then billing stops.</li>
          <li>Months already worked are not refundable.</li>
          <li>If you cancel within 7 days of your first payment and before we start work, we refund that payment in full.</li>
        </ul>
      </P>
      <P h="Not refundable">
        <ul>
          <li>Advertising spend paid to TikTok, Amazon, Walmart, eBay or other platforms.</li>
          <li>Third-party fees, such as marketplace, software or design asset fees, paid on your behalf.</li>
          <li>Outcomes decided by a marketplace, such as an account being rejected or suspended.</li>
        </ul>
      </P>
      <P h="How to request a refund">
        <p>Email {COMPANY.email} with your name, invoice number and reason. We reply within 3 business days. Approved refunds go back to the original payment method within 10 business days.</p>
      </P>
    </>
  );
}

export const POLICIES = {
  "privacy-policy": { title: "Privacy Policy", Body: Privacy },
  "terms-of-service": { title: "Terms of Service", Body: Terms },
  "refund-policy": { title: "Refund Policy", Body: Refund },
};

export default function PolicyPage({ id }) {
  const { title, Body } = POLICIES[id];
  return (
    <main className="policy band">
      <a href="#top" className="back">← Back to home</a>
      <h1>{title}</h1>
      <p className="updated">Last updated: {UPDATED}</p>
      <Body />
      <div className="policy-links">
        {Object.entries(POLICIES).filter(([k]) => k !== id).map(([k, v]) => (
          <a key={k} href={`#${k}`}>{v.title}</a>
        ))}
      </div>
    </main>
  );
}
