/* STELLAR Marketing Partner Agreement: the single source for the agreement text.
   Used by the training page (#/join), the PDF (scripts/build-agreement-pdf.py) and the
   sign-up function (netlify/functions/partner-signup.mjs checks the version).
   When the terms change: bump VERSION, rebuild the PDF, and update AGREEMENT_VERSION in
   netlify/functions/lib/partner-agreement-version.mjs. */
(function (root) {
  const AGREEMENT = {
    version: "2026-11-29.3",
    title: "STELLAR Marketing Partner Agreement",
    intro: "This agreement is between Apropos Group LLC, doing business as Stellar Intelligent Software Developers (\"STELLAR\"), and the person accepting it below (\"Partner\").",
    terms: [
      ["Relationship", "Partner is an independent contractor, not an employee, agent or franchisee of STELLAR. The relationship is non-exclusive. Partner pays no fee to join."],
      ["Partner's role", "Partner introduces prospective clients to STELLAR. STELLAR runs all consultations, quotes all pricing, and signs all client contracts."],
      ["Referral credit", "A referral is credited to the first Partner who logs the prospect with STELLAR (business name, contact, Partner's name and date). Credit lasts 90 days from the day the prospect is logged. A prospect already in STELLAR's system, or logged by another Partner, is not eligible."],
      ["Commission", "STELLAR pays Partner $1,000 for each referred client who signs a contract for either STELLAR product: the STELLAR Custom-Designed Business System or the STELLAR Personal Assistant. The commission is the same no matter how the client's system is customized or designed, including any add-ons such as additional agents."],
      ["When a commission is earned", "A commission is earned when all of these are true: (1) the client's setup payment has cleared, (2) the client's onboarding is complete, meaning their system is live, and (3) the client's 7-day free trial after Launch has ended without the client canceling."],
      ["When Partner is paid", "STELLAR pays an earned commission by bank transfer on the Friday after the client's 7-day free trial ends. If that Friday is a bank holiday, payment is made the next business day."],
      ["No commission owed", "No commission is owed if the client never pays, the payment is declined or reversed, or the client cancels before onboarding is complete or during the 7-day free trial after Launch."],
      ["Tax information", "Partner provides a completed IRS Form W-9 before the first payment. Partner is responsible for their own taxes."],
      ["Parties to this agreement", "This agreement is between STELLAR and Partner only. Any arrangement Partner makes with anyone else is between Partner and that person. STELLAR is not a party to it and has no obligation to anyone other than Partner."],
      ["What Partner may say", "Partner may describe STELLAR's products as presented in the Partner training and give out the demo line, (702) 710-2622. Partner may quote the setup fee and any offer published in the training, but may not quote a monthly price (STELLAR sets it in each client's Design Session) or any other price, discount or terms; promise features, results or delivery dates; sign or agree to anything on STELLAR's behalf; or collect payment from a client."],
      ["Marketing rules", "Partner follows all laws on calls, texts and email, including consent rules for marketing texts and calls. No robocalls, purchased contact lists, bulk messages to strangers, or misleading claims. Partner uses STELLAR's name only as shown in the training and never presents themselves as STELLAR's official account."],
      ["Confidential information", "Partner keeps private any non-public information about STELLAR, its pricing and its clients, during and after this agreement."],
      ["Ending the agreement", "Either party may end this agreement at any time by written notice, including email. Commissions earned before it ends are still paid on schedule."],
      ["Changes", "STELLAR may update these terms with 30 days' written notice. Referrals logged before a change keep the terms in effect when they were logged."],
      ["Governing law", "This agreement is governed by the laws of the State of Nevada."]
    ]
  };
  if (typeof module !== "undefined" && module.exports) module.exports = AGREEMENT;
  else root.PARTNER_AGREEMENT = AGREEMENT;
})(typeof window !== "undefined" ? window : globalThis);
