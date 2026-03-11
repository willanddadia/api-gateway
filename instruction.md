# Instruction: Adding a New API Playground

Use this prompt to add a new API integration to the Conversational Commerce API Tester.

---

### Prompt for adding a new API

"Add a new API playground for **[API NAME]** to the project. Follow these specific implementation requirements:

1. **Page Structure**: 
   - Create a new directory `/src/app/[slug]` and a `page.tsx` file.
   - Use the standard technical playground layout: A grid with a left column for forms/credentials and a right column for output.
   - Ensure the content is wrapped for the project's **28rem fixed width** layout.

2. **Components**:
   - Use components exclusively from `@will-and/design-system` (`Card`, `Input`, `Button`, `Label`, `Select`, etc.).
   - Buttons must be `size="md"` and have a constant width (`w-64`) and be centered (`mx-auto`).

3. **Functionality**:
   - Implement a 'Credentials' card that handles API keys/tokens.
   - Save credentials to `localStorage` under the `api_tester_keys` object.
   - Implement a 'Request Parameters' card with relevant form fields.
   - Use the project's `/api/proxy` route for outgoing requests to bypass CORS.

4. **Output**:
   - Use the standalone `<RequestViewer />` component for the 'Outgoing Request' area to provide JSON, cURL, and Axios snippets.
   - Display the live response status and data in a monospaced `<pre>` block.

5. **Navigation**:
   - Add the new API to the `Sidebar.tsx` navigation items.
   - Use a relevant icon from `lucide-react`.

6. **Styling**:
   - Align with the project theme: Green (`#10b981`) for primary buttons and headers."

---

### Implementation Checklist
- [ ] Folder created in `src/app/[slug]`
- [ ] Logic for `localStorage` persistence implemented
- [ ] Proxy request handler integrated
- [ ] `RequestViewer` integrated for multi-format output
- [ ] Sidebar entry added
- [ ] Verified centered layout for 28rem width
