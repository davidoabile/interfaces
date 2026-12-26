# Sigmar legal page template

Editable static SVG review compositions, not production web or native UI. Public website uses Sigmar charcoal; administration supports approved cool light and warm charcoal. Desktop and narrow layouts share the same example document. Original logo paths are extracted from the existing AOS artwork. Satoshi is declared but is not bundled; use the approved font in production (Lato fallback in this environment).

Run `python render.py` from this directory to regenerate the SVGs after editing `document.json`. The JSON is illustrative, not approved legal terms. No external dependencies are required to regenerate SVGs.

Production document contract should add immutable document ID, product scope, locale, version, publication status, effective date, approved structured content (headings, paragraphs, nested clauses, lists, tables, links), previous versions, and canonical PDF URL. Generate stable section anchors and use accessible semantic HTML or native equivalents. Only published documents should appear on the public site. Download PDF must match the exact displayed version. Acceptance, when required, belongs in a separate explicit consent flow recording document ID/version; merely reading a document does not record acceptance. No approval or publication operation is implied by these mockups.

Review states: reader, version history, mobile document selector and mobile contents selector. Static buttons illustrate UI only. PDF download and CustomerCare use existing production services; they are not implemented in this SVG generator. Website navigation and admin global navigation are contextual and are not redesigned here. Nothing pushed to GitHub.
