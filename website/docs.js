/* humanrounds.org/docs — sidebar, page bodies and the two languages.

   Same shape as landing.js: one dictionary, one render pass, `data-i18n`-style
   keys. landing.js still owns the header, the footer and the language toggle —
   this file only owns what is inside .docs-shell, and re-renders when landing.js
   dispatches `human-rounds:language`.

   A page is a thin HTML shell carrying `data-docs-page="<id>"`; its whole body
   lives here as one HTML string, exactly like the blog posts do in landing.js.
   Adding a page = one PAGES entry, one GROUPS reference, two body keys, one
   HTML shell, one route in app/server/index.mjs. */
(function () {
  var SHOT = '/web/docs-shots/';

  var PAGES = [
    { id: 'index',              href: '/docs',                      en: 'Introduction',            es: 'Introducción' },
    { id: 'pre-consult',        href: '/docs/pre-consult-interview',en: 'Pre-consult interview',   es: 'Entrevista previa' },
    { id: 'referral-orders',    href: '/docs/referral-orders',      en: 'Referral orders read by AI', es: 'Órdenes leídas por IA' },
    { id: 'prepared-clinician', href: '/docs/prepared-clinician',   en: 'The prepared clinician',  es: 'El médico llega preparado' },
    { id: 'scan-to-register',   href: '/docs/scan-to-register',     en: 'Scan to register',        es: 'Registro por escaneo' },
    { id: 'record-handoff',     href: '/docs/health-record-handoff',en: 'Health-record handoff',   es: 'Envío a la historia clínica' },
    { id: 'booking',            href: '/docs/booking-and-queue',    en: 'Booking',                 es: 'Turnos' },
    { id: 'staff-panel',        href: '/docs/staff-panel',          en: 'The desk and the panel',  es: 'La ventanilla y el panel' },
    { id: 'install',            href: '/docs/install',              en: 'Install',                 es: 'Instalación' },
    { id: 'connectors',         href: '/docs/connectors',           en: 'Connectors',              es: 'Conectores' },
    { id: 'writing-connector',  href: '/docs/writing-a-connector',  en: 'Writing a connector',     es: 'Escribir un conector' }
  ];

  var GROUPS = [
    { en: '',                        es: '',                        items: ['index'] },
    { en: 'What makes it different', es: 'Lo que lo hace distinto', items: ['pre-consult', 'referral-orders', 'prepared-clinician', 'scan-to-register', 'record-handoff'] },
    { en: 'Everyday use',            es: 'El día a día',            items: ['booking', 'staff-panel'] },
    { en: 'Run it yourself',         es: 'Instalarlo',              items: ['install', 'connectors', 'writing-connector'] }
  ];

  function page(id) {
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return PAGES[i];
    return null;
  }

  /* One screenshot per page, so the lightbox opens with no prev/next controls
     (photo-zoom's single-photo rule). A page that ever gets a second shot must
     give both the same data-photozoom-group. */
  var V = '?v=1215'; /* one cache version for every docs picture */
  /* A phone gets the same mockup rendered at 390 px (name-phone[-es].png), so the
     text in it stays readable; the zoom keeps the full desktop picture. */
  function shot(file, alt, caption) {
    var phone = file.replace(/(-es)?\.png$/, '-phone$1.png');
    return '<figure class="docs-shot">' +
      '<button type="button" data-photozoom data-photozoom-src="' + SHOT + file + V + '"' +
      ' data-photozoom-alt="' + alt + '" aria-label="' + alt + '">' +
      '<picture><source media="(max-width: 560px)" srcset="' + SHOT + phone + V + '">' +
      '<img src="' + SHOT + file + V + '" alt="' + alt + '" loading="lazy"></picture></button>' +
      (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  }

  /* Step-by-step pictures (line drawings, /web/illustrations/step-*.png and
     intake-*.png). The picture carries no text: the caption is HTML, so it
     translates. items = [[file, title, text], …]. */
  var ART = '/web/illustrations/';
  function pic(file) {
    return '<img src="' + ART + file + '.png' + V + '" alt="" width="240" height="240" loading="lazy">';
  }
  function steps(items) {
    var html = '<ol class="docs-steps">';
    for (var i = 0; i < items.length; i++) {
      html += '<li>' + pic(items[i][0]) + '<b>' + items[i][1] + '</b> <span>' + items[i][2] + '</span></li>';
    }
    return html + '</ol>';
  }
  /* One question with its picture cards, the way the patient sees it.
     cards = [[file, label], …]. */
  function question(text, cards) {
    var html = '<div class="docs-question"><p>' + text + '</p><ul>';
    for (var i = 0; i < cards.length; i++) {
      html += '<li>' + pic(cards[i][0]) + cards[i][1] + '</li>';
    }
    return html + '</ul></div>';
  }

  var copy = {
    en: {
      navDocs: 'Docs',
      docsNext: 'Next',
      docsStatus: 'Status',

      index: {
        title: 'Human Rounds documentation',
        lead: 'Human Rounds is a medical platform built around AI for hospitals, clinics and health centres, public and private. The AI does the repetitive work around a visit, such as the patient interview, reading paper orders and filing, and the care team makes the decisions. It is running today at Hospital de Pinamar, Argentina.',
        body:
          '<h2>How one visit runs</h2>' +
          steps([
            ['visit-before', 'Before.', 'The patient books on the site, on WhatsApp or at the desk, and the AI reads the photo of the referral order.'],
            ['visit-door', 'At the door.', 'Reception registers the patient by typing the ID number, and scanning the ID at the desk instead is a prototype.'],
            ['visit-room', 'In the room.', 'The clinician opens the day’s list of patients, with a triage colour from the interview and a summary of the record prepared ahead of the visit.'],
            ['visit-after', 'After.', 'The appointment goes into the health record: pushed by the server and retried on its own, or loaded in one click by a browser extension where the record system gives a server no way in.']
          ]) +
          '<h2>What an installation switches on</h2>' +
          '<p>Every AI feature needs an AI key and every channel needs its connector, so each installation chooses. Hospital de Pinamar runs booking and the staff panel every day and loads appointments into the health record through the browser extension; WhatsApp to patients is switched off there. Each page here says what is built and what is only a prototype.</p>' +
          '<p>Also in the product: ten interface languages, a patient account that keeps appointments and study results in one place, and an MCP server so a patient’s own AI assistant can book for them.</p>' +
          '<h2>What it is not</h2>' +
          '<p>It is <b>not a diagnosis engine</b>. Every AI output is a proposal a person approves, rejects or edits, and the existing medical record stays the source of truth. Triage rules can escalate a patient, never downgrade one.</p>' +
          '<p>It is <b>not measured yet</b>. Nothing here claims a change in waiting times, absenteeism or cost, because the platform has not run long enough anywhere to have that data.</p>' +
          '<h2>Try it or run it</h2>' +
          '<p>The <a href="https://demo.humanrounds.org/?lang=en">live demo</a> is a full installation of a fictional town, rebuilt every day. To put it on your own machine, start with <a href="/docs/install">Install</a>. Documentation and roadmap are on <a href="https://github.com/visualpharm/human-rounds" rel="noopener">GitHub</a> under Apache-2.0; the application code is AGPL-3.0 and is published there module by module, after privacy and security review.</p>'
      },

      'pre-consult': {
        title: 'Pre-consult interview',
        lead: 'The patient scans a QR and answers on their own phone, one question at a time. The doctor reads the answers before the patient walks in.',
        status: 'Live. Switched on doctor by doctor; needs an AI key.',
        body:
          steps([
            ['step-scan', 'Scan.', 'A poster with the doctor’s QR hangs at the door. The same link comes with the booking confirmation.'],
            ['step-question', 'One question at a time.', 'Each screen asks one thing; the usual answers are one tap away.'],
            ['step-voice', 'Or say it.', 'Any answer can be typed or dictated instead.'],
            ['step-doctor', 'The doctor reads first.', 'A triage colour and a short summary wait in the doctor’s list for that appointment.']
          ]) +
          question('What brings you in today?', [
            ['intake-pain', 'Pain'], ['intake-fever', 'Fever'], ['intake-cough', 'Cough'], ['intake-checkup', 'Check-up']
          ]) +
          '<h2>How it works</h2>' +
          '<ul>' +
            '<li><b>No app to install.</b> The patient signs in to their account; where that is not possible, the ID number is enough.</li>' +
            '<li><b>The AI asks the follow-ups</b> a clinician would ask about that specific complaint, then stops. It does not run a fixed questionnaire past someone who already answered.</li>' +
            '<li><b>The doctor’s confirmation makes the paper.</b> When the interview ends in a prescription or an order, the doctor confirms it and the printable document is ready.</li>' +
          '</ul>' +
          '<h2>Where the model is not trusted</h2>' +
          '<p>Red-flag rules are <b>deterministic code</b> outside the model’s instructions. Certain answers raise the triage level no matter what the model concluded. The model may raise a patient’s urgency; it may never lower it below what the rules set.</p>' +
          '<p>The doctor sees the raw answers next to the summary, so a wrong summary is visibly wrong rather than quietly wrong.</p>' +
          '<h2>Editing what it asks</h2>' +
          '<p>Staff can edit the instructions behind the interview in the staff panel, under AI instructions. They set the questions it asks and the order and prescription it drafts.</p>'
      },

      'referral-orders': {
        title: 'Referral orders read by AI',
        lead: 'A patient photographs the paper referral, and the AI reads it, handwriting included, and proposes the specialty, the doctor and a time. Staff approve or reject the proposal with one click.',
        status: 'Live. Needs an AI key; without one the request still arrives with its photo, and staff read the order themselves.',
        body:
          shot('referral-orders.png', 'The staff queue of referral orders read by AI',
               'Each request carries the AI’s reading, the order photo, and one click to approve.') +
          '<h2>What the AI pulls off the paper</h2>' +
          '<ul>' +
            '<li>The <b>specialty or study</b> requested, matched against the catalogue of what this installation actually offers.</li>' +
            '<li>The <b>diagnosis</b> and the <b>practices</b> written on the order.</li>' +
            '<li>The <b>issue date</b>, which is what makes an order expired.</li>' +
            '<li>Whether it is <b>signed and stamped</b>.</li>' +
          '</ul>' +
          '<h2>What staff see</h2>' +
          '<p>Every request arrives with a plain-language verdict, <b>looks right</b> or <b>doubtful</b>, along with the fields the AI extracted and the photo it read them from. Staff never have to open a separate viewer to check a value.</p>' +
          '<p>Each order gets <b>one reading</b>, a single pass of one model. Its instructions are editable from the panel, and the whole queue can be worked in bulk when the readings agree.</p>' +
          '<h2>A rejection carries the next step</h2>' +
          '<p>The patient never gets a bare error. An expired order comes back with what to do about it; a wrong specialty comes back with a link to the right one; an unreadable photo comes back with a link to upload another. The rejection reasons are a <b>curated list</b>, so the answer is the same wherever it comes from.</p>'
      },

      'prepared-clinician': {
        title: 'The prepared clinician',
        lead: 'Before the first patient of the day, the list is already read: a triage colour per row, the reason in the patient’s own words, and a summary drawn from the record.',
        status: 'Today’s patient list is live at the Pinamar installation. The triage colour and the record summary are live in the product and need the interview and an AI key. Reading history from an outside record system is planned.',
        body:
          shot('prepared-clinician.png', 'Today’s patient list with a pre-visit summary open',
               'Today’s list on the left, the pre-visit summary of the selected patient on the right.') +
          '<h2>What the summary carries</h2>' +
          '<ul>' +
            '<li><b>The reason</b>, taken from the pre-consult interview, in the patient’s words.</li>' +
            '<li><b>Relevant history</b>: the conditions that matter for today’s complaint.</li>' +
            '<li><b>Current medication.</b></li>' +
            '<li><b>Trends</b>, where there are repeated measurements to plot.</li>' +
            '<li><b>The last visit</b> and what changed at it.</li>' +
          '</ul>' +
          '<h2>Where it comes from</h2>' +
          '<p>The summary is assembled from what the installation holds on the patient plus the pre-consult interview, and it is <b>prepared ahead of the visit</b>, up to a day and a half before, so the clinician does not wait for it. Numeric trends are extracted by code without the model, so a chart cannot show a number nobody recorded.</p>' +
          '<h2>It is a draft</h2>' +
          '<p>The summary is labelled as AI-written on the screen where it is read. The underlying record is one click away, and the clinician’s own note is what gets filed.</p>'
      },

      'scan-to-register': {
        title: 'Scan to register',
        lead: 'A camera at the desk reads the ID barcode and the insurance QR, and fills the health-record registration. A credential format nobody has seen before is learned once and recognised from then on.',
        status: 'Prototype. Built and tested, not yet running in production.',
        body:
          shot('scan-to-register.png', 'The reception desk registration screen with a scanned document',
               'The document is read at the desk; the fields land in the health record without retyping.') +
          '<h2>What it reads</h2>' +
          '<ul>' +
            '<li>The national ID barcode. Its document number, sex and date of birth are reliable, while accented names come out approximate, because the barcode is plain ASCII.</li>' +
            '<li>The insurance credential QR, which each provider designs differently.</li>' +
            '<li>A photo of the card, when the phone camera or the network does not work. If the barcode in the photo does not decode, a vision model reads the card image.</li>' +
          '</ul>' +
          '<h2>Learning an unknown credential</h2>' +
          '<p>An unrecognised QR goes through four stages, and <b>the model is only the last one</b>: known providers, then rules learned from earlier scans, then a structural reading of the raw fields, and only then a model call. Whatever the model works out is saved as a rule, so the next patient with that card parses instantly and for free.</p>' +
          '<h2>Patients can register themselves</h2>' +
          '<p>The same reader runs on the patient’s own phone, which focuses on a dense barcode far better than a desk webcam. A self-registration lands in a queue at the desk, where reception confirms it into the health record.</p>' +
          '<p>This desk reader is separate from the sign-up by ID photo described in <a href="/docs/booking-and-queue">Booking</a>, which is part of the product.</p>'
      },

      'record-handoff': {
        title: 'Health-record handoff',
        lead: 'An approved appointment has to reach the health record. Either the server pushes it and retries until it lands, or a browser extension loads it in one click where the record system gives a server no way in.',
        status: 'Live at the Pinamar installation through the browser extension. The server push with retries is built and switched off there.',
        body:
          shot('health-record-handoff.png', 'The health-record queue showing retries in progress',
               'The queue drains itself. Nobody re-enters an appointment because a system was down.') +
          '<h2>Nothing breaks because of an integration</h2>' +
          '<p>The rule is that <b>local state is committed first</b>. Once staff approve, the appointment exists, and the handoff runs as a background job. A failed push becomes a queue entry with a retry time, so the front desk never sees an error it has to interpret.</p>' +
          '<p>The same rule covers email and messaging: a missing key means a notification is skipped, never that a booking fails.</p>' +
          '<h2>The browser extension</h2>' +
          '<p>Some record systems give a server nothing to write to. For those, an extension in the staff browser takes the approved appointments from Human Rounds and loads each one into the record system’s own screen, under the staff member’s own session. Hospital de Pinamar works this way.</p>' +
          '<h2>What gets written</h2>' +
          '<p>The patient, the professional, the service and the slot, mapped onto the health record’s own identifiers. Patients who exist there already are matched rather than duplicated.</p>' +
          '<h2>When the two disagree</h2>' +
          '<p>An appointment can also be moved or cancelled inside the health record itself. An inbound sync reads those changes back, so the staff panel does not keep offering a slot that no longer exists.</p>'
      },

      booking: {
        title: 'Booking',
        lead: 'How a patient gets an appointment, from the first letters they type to the reminder the day before.',
        status: 'Live at the Pinamar installation.',
        body:
          shot('booking.png', 'Cardiology doctors, each with the first free time and More times', '') +
          '<h2>Finding the service</h2>' +
          '<p>The patient types what they are looking for, and the search answers from the first letters, across the hospital and every health centre at once. It matches on word roots, so <i>cardio</i> finds cardiology and <i>traumato</i> finds traumatology, and it searches specialties, service names and the professionals themselves.</p>' +
          '<p>What it never does is invent an option. A service that is attended first-come-first-served is labelled as such and leads to its opening hours instead of a calendar. A service the installation does not offer says so and points at the ones it does.</p>' +
          '<h2>Being offered a time</h2>' +
          '<ul>' +
            '<li><b>The slots are real.</b> They come from the professional’s own agenda, minus what is already taken, minus that day’s closures. Nothing is offered that the desk would then have to undo.</li>' +
            '<li><b>Nearest first, grouped by day.</b> The patient sees the first date that exists and can walk forward from it.</li>' +
            '<li><b>A chosen slot is held</b> while they finish: three minutes for a signed-in patient, ten for someone who still has to sign in. Two people cannot take the same time, and an abandoned booking releases the slot on its own.</li>' +
            '<li><b>The first appointment shown is the earliest one, and the others follow it.</b> Every band that promises a time leads to a flow that can actually give it.</li>' +
          '</ul>' +
          '<h2>Three doors, one appointment</h2>' +
          '<p>A patient can book <b>on the site</b>, <b>in the chat</b> on the corner of the page, or <b>on WhatsApp</b>. In each case the assistant asks the same questions and produces the same request. The chat needs an AI key and WhatsApp needs its connector; a door that is not connected is not shown. A conversation that starts on WhatsApp can be tied to the account already logged in on the site with a short code, so nobody dictates their ID number twice.</p>' +
          '<p>A patient’s own AI assistant can book too, through an MCP server, with a token the patient issues from their account.</p>' +
          '<p>Whichever door it came through, identity comes from the session, never from what the message says. Somebody who writes “I am booking for my mother” has to be logged in as the person who is allowed to.</p>' +
          '<h2>The account</h2>' +
          '<p>Where the installation keeps its own accounts, signing up takes a photo of the identity document, front and back. The details are read from it, and health coverage is looked up in the national registry instead of being asked for. What the registry cannot answer stays editable by hand — no field is ever locked because a lookup failed. Where a city portal already knows its residents, as in Pinamar, the patient arrives signed in from the portal and there is no second account to create.</p>' +
          '<h2>Before the visit</h2>' +
          '<ul>' +
            '<li><b>A confirmation the moment it is booked</b>, with the address of that particular centre, the date in words, and what to bring.</li>' +
            '<li>Each service has its own preparation instructions, such as fasting, previous studies or arriving earlier. They are written once for the service, so the site, the email and the desk say the same thing.</li>' +
            '<li><b>A reminder the day before</b>, by email, and on WhatsApp where it is connected, that asks a yes-or-no question. Answering confirms it or cancels it; nothing else is required of the patient.</li>' +
          '</ul>' +
          '<h2>Cancelling, and the waitlist</h2>' +
          '<p>A patient can cancel from the email, from the reminder, or from their own account. A freed slot does not sit there: the next person on the waitlist for that service is offered it automatically, and the offer expires so it moves on to the next person if nobody takes it.</p>' +
          '<p>Waitlists exist because the honest answer to “nothing until October” is not to send the patient away. They register once and get told when something opens.</p>' +
          '<h2>When the answer is no</h2>' +
          '<p>A refusal always carries the next concrete step as a link to the right page. An order that cannot be read gets the instruction to photograph it again with the parts that were missing named. A service with no availability gets the waitlist and the nearest centre that has one. A patient who already holds the maximum number of appointments gets shown the one they hold, with the option to move it.</p>' +
          '<h2>Two rules worth knowing</h2>' +
          '<p><b>Walk-in services offer appointments only for the same day.</b> If a service is first-come-first-served, no screen promises it a time on any other day.</p>' +
          '<p><b>How many appointments a patient may hold at once is a number</b>, resolved per doctor, then per service, then per installation. Kinesiology ships at ten because a course of treatment is ten sessions; most services ship at one. It applies to what the patient books themselves, never to what the front desk books for them.</p>'
      },

      'staff-panel': {
        title: 'The reception desk and the staff panel',
        lead: 'Everything patients ask for arrives in one list in the staff panel. The AI reads each request first, and the staff make every decision.',
        status: 'Live at the Pinamar installation.',
        body:
          shot('referral-orders.png', 'The Requests list, with the AI’s reading of each referral order') +
          '<p>Every request lands in one list, oldest first, with the AI’s reading of the referral order already attached: what study it asks for, which specialty it belongs to, whether the professional’s signature and licence are there. The person at the desk approves, rejects, or edits and then approves.</p>' +
          '<p>Approving a request books the appointment, sends it to the health record and emails the patient. If the health record is down, the booking and the email still happen, and the record receives the appointment later. Detail: <a href="/docs/health-record-handoff">Health-record handoff</a>.</p>' +
          '<p>To reject a request, staff pick a reason from a short list. The patient reads that reason, and it tells them what to fix, so it comes from the list and is never typed by hand. When a new reason comes up often, an administrator adds it to the list in the panel.</p>' +
          '<h2>Today’s patients</h2>' +
          '<p>This screen shows the day: who is coming, at what time, to which professional, with what coverage, and whether they answered the reminder. Staff add anyone who arrives without an appointment, so the list matches the people in the waiting room.</p>' +
          '<h2>Agendas and the calendar</h2>' +
          '<ul>' +
            '<li>Each professional has an agenda with days, hours, appointment length, centre and services.</li>' +
            '<li>Staff can enter exceptions to an agenda, such as a holiday, a training day or an afternoon in another centre. The patient site stops offering those times as soon as they are entered.</li>' +
            '<li>The desk and the patients see the same calendar, so nobody has to copy appointments between two systems.</li>' +
            '<li>A professional who leaves and has appointments on record is disabled, not deleted, so their history stays readable.</li>' +
          '</ul>' +
          '<h2>Who sees what</h2>' +
          '<p>The product ships with five roles, and a new endpoint is closed to all of them until it is deliberately opened:</p>' +
          '<ul>' +
            '<li>An administrator sees everything, including users, services and settings.</li>' +
            '<li>The front desk handles requests and today’s patients, and books appointments on a patient’s behalf.</li>' +
            '<li>A schedule manager edits agendas, exceptions and closed days.</li>' +
            '<li>A professional sees their own agenda and patients, with the pre-consult interview and the record summary.</li>' +
            '<li>A reports user sees the numbers and no identifying data beyond what a report needs.</li>' +
          '</ul>' +
          '<p>An installation adds its own roles on the Roles and permissions screen. Staff log in with a password and, optionally, a second factor or a passkey. Where a city portal signs staff in, as in Pinamar, the portal handles login. Sessions are the only source of identity anywhere in the product.</p>' +
          '<h2>Reports</h2>' +
          '<p>Each report answers one question in a sentence above its chart. The reports show how much of the offered capacity was used, who did not come and to which services, and how much care given to insured patients was never billed to their insurer.</p>' +
          '<h2>Settings and system health</h2>' +
          '<p>Languages, location, the site’s own texts, the AI instructions and the API keys are edited in the panel, without a redeploy. The panel shows whether each key is present and never displays its value. A status screen shows which integrations are answering right now, including the health record, the coverage registry, WhatsApp, email and the AI provider.</p>'
      },

      install: {
        title: 'Install',
        lead: 'Human Rounds runs as one container next to a Postgres database and needs no cache or message broker. On the first run, a setup wizard writes the installation’s own data package.',
        body:
          '<h2>What you need</h2>' +
          '<ul>' +
            '<li><b>Docker</b> with the compose plugin, or Python 3.12 and Postgres 16 on the host.</li>' +
            '<li>A domain and a reverse proxy for TLS, if the site is to be public. The app itself speaks plain HTTP on one port.</li>' +
            '<li>An <b>AI key</b>, only for the features that read paper, interview patients or summarise a record. Everything else runs without one.</li>' +
          '</ul>' +
          '<h2>Run it</h2>' +
          '<p>The application repository is not public yet: its modules reach the <a href="https://github.com/visualpharm/human-rounds" rel="noopener">public repository</a> one by one, after privacy and security review. Access to the full code is given on request through <a href="/#contact">Contact</a>. With a checkout, one command installs everything:</p>' +
          '<pre><code>git clone &lt;repository-url&gt; human-rounds\ncd human-rounds\n./install.sh</code></pre>' +
          '<p><code>install.sh</code> checks Docker, creates <code>.env</code> from <code>.env.example</code>, starts the application and Postgres with Docker Compose, waits until both are healthy and prints the setup address. The same by hand:</p>' +
          '<pre><code>cp .env.example .env\ndocker compose up -d --build\n# then open http://localhost:7700/setup</code></pre>' +
          '<p>Logs: <code>docker compose logs -f app</code>. Stop: <code>docker compose down</code>.</p>' +
          '<p>The <b>setup wizard</b> has seven steps: Welcome, Location, Data pack, Languages, Admin account, API keys (optional) and Done. It only writes to the database at the last one, so an abandoned setup leaves nothing behind.</p>' +
          '<h2>Without Docker</h2>' +
          '<pre><code>apt-get install poppler-utils ffmpeg postgresql-client tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng\npip install -r requirements.txt\nDATABASE_URL=postgresql://user:password@localhost/humanrounds TURNOS_ASGI=1 PORT=7700 python3 asgi_main.py</code></pre>' +
          '<p><code>poppler-utils</code> turns a referral order that arrives as a PDF into an image before the AI reads it, <code>ffmpeg</code> converts patients’ voice messages, <code>tesseract-ocr</code> reads text off uploaded documents, and <code>postgresql-client</code> takes the database dumps for backups. The schema is created on the first start.</p>' +
          '<h2>Server size</h2>' +
          '<p>One small virtual machine is enough to start a hospital and its health centres. No load figures are published yet. The AI provider bills the AI features separately, per use. There is no Redis and no message broker to deploy: background jobs wait in a queue inside the same Postgres.</p>' +
          '<h2>Backups</h2>' +
          '<p>The built-in backup encrypts the database dump and the uploaded files (photos and PDFs of referral orders, document photos) and sends both to S3-compatible storage you choose. Uploaded files are the one thing a database dump cannot bring back, so keep their directory on a volume that is backed up.</p>' +
          '<h2>What runs in the background</h2>' +
          '<p>A job queue kept in the same Postgres does the work nobody triggers. By default it runs inside the web process; a busier installation starts it as a separate worker. The jobs: sending the day-before reminders, re-offering a freed slot to the waitlist, retrying appointments the health record refused, preparing record summaries ahead of the clinic, taking off-site backups, and watching whether the AI provider is answering. Each can be switched off with a setting, and each one failing degrades only itself.</p>' +
          '<h2>The data package</h2>' +
          '<p>Everything specific to one town, such as centres, services, professionals, specialties, preparation instructions and the site’s own texts, lives in a <b>data package</b> layered over a country package and a global one. You only write what differs from the layer below. Upgrading the software does not touch it, and a second installation gets its own package on the same code.</p>' +
          '<h2>Upgrading</h2>' +
          '<p>Pull and redeploy. The database migrates itself on boot, forward only, and refuses to run a migration twice. Your data package, your settings and your uploads are outside the image and survive the redeploy untouched. Take the database dump first anyway.</p>' +
          '<h2>Modules</h2>' +
          '<p>Appointments and the pre-consult interview are separate modules. An installation can turn off a module it does not need, and a new module plugs into the same platform core: the core owns the account, the session, the roles and the data package, and a module owns its own routes and screens.</p>' +
          '<h2>Configuration, and where it lives</h2>' +
          '<p>The process needs only the database connection and its port from the environment. Everything the institution changes afterwards, including languages, location, keys, the texts and the AI instructions, is edited from the panel and takes effect without a redeploy. Connectors are switched on from the command line; see <a href="/docs/connectors">Connectors</a>. Secrets are written, never read back: the panel reports a key as present or missing and nothing else.</p>'
      },

      connectors: {
        title: 'Connectors',
        lead: 'Identity, coverage, health records and messaging work differently in every country. Each sits behind a small interface, so adding a country means adding connectors to the project. With no connectors at all, Human Rounds still works as an appointment system.',
        body:
          '<h2>The eight things a connector can be</h2>' +
          '<ul>' +
            '<li>An identity connector verifies a person against the national identity system.</li>' +
            '<li>A coverage connector finds which insurer or public scheme a patient belongs to.</li>' +
            '<li>A health-record connector writes appointments into the institution’s record system.</li>' +
            '<li>A clinical-history connector reads what already exists about the patient, including archives older than the current system.</li>' +
            '<li>A professional-registry connector confirms that a licence number is real and active.</li>' +
            '<li>A messaging connector uses the channel people in that country actually answer.</li>' +
            '<li>An availability connector shows appointment slots kept in another organisation’s system.</li>' +
            '<li>An email connector sends confirmations and reminders through a mail provider.</li>' +
          '</ul>' +
          '<p>Argentina ships connectors for most of them. The health record has no default: an installation chooses its own. The clinical-history archives are stubs. Below are the four an institution usually turns on first, and exactly what it has to obtain to do it.</p>' +
          '<p>A connector is switched on from the command line, and <code>conn list</code> shows which ones are configured:</p>' +
          '<pre><code>python3 manage.py conn enable &lt;id&gt; --set KEY=value\npython3 manage.py conn list</code></pre>' +
          '<h2>Identity</h2>' +
          '<p>Lets a patient log in as themselves, verified against the national identity provider, instead of a password you have to reset by phone.</p>' +
          '<p><b>What the institution needs:</b> to be registered with the national identity provider as a relying party, which in Argentina is the municipality’s own agreement with the registry. That registration returns a client identifier and a secret, and takes the callback address of your installation. Once these three values are set, the login button appears.</p>' +
          '<p><b>Before you have it:</b> a test mode runs the entire login flow against synthetic identities with no network call, so the screens can be reviewed and demonstrated while the paperwork is in progress. <b>Without it:</b> password login stays on. The product will not let an installation end up with zero usable ways to log in.</p>' +
          '<h2>Coverage</h2>' +
          '<p>Answers “which insurer is this person in today” from the national registry, at the moment of registration and again at the moment of the appointment. It is what makes billing recovery possible, because the patient who says they have no coverage frequently does.</p>' +
          '<p><b>What the institution needs:</b> nothing, to start. There is a public lookup that requires no credentials and is on by default. A service account for the ministry’s registry gives higher limits and a documented interface, and is worth requesting once the volume justifies it.</p>' +
          '<p><b>Without it:</b> the patient types their insurer and membership number by hand, as they do today at every desk.</p>' +
          '<h2>The health record</h2>' +
          '<p>Pushes each approved appointment into the institution’s clinical record system, so the visit exists where the clinician actually works and not only in Human Rounds.</p>' +
          '<p><b>What the institution needs:</b> the address of its record-system instance, a service user and password created inside it, and the institution’s own identifier there. The professionals and specialties you offer have to exist on that side too. Matching them is most of the work, and it is done once.</p>' +
          '<p><b>Without it, or when it is down:</b> approving still books the appointment and still emails the patient. The write is queued and retried on its own every few minutes, and a record system that is refusing is not hammered. Nothing a patient or a receptionist does is ever blocked by the record system being unavailable. It can also be switched off deliberately, which is what an installation evaluating the product does on day one.</p>' +
          '<h2>WhatsApp</h2>' +
          '<p>In much of the world this is the only channel a patient reliably reads. It carries the verification code when an account is created, the reminder the day before, and the booking conversation itself.</p>' +
          '<p><b>How to connect it.</b> <b>Meta’s official cloud API</b> is the production path. It needs a business account, a verified number and an access token, and it carries the conversations and, through an Authentication template, the verification codes. A <b>self-hosted gateway</b>, a second container paired with a phone by QR, exists for development only.</p>' +
          '<p><b>What the institution needs:</b> a phone number that belongs to the institution and not to a person, and a webhook address on your installation for inbound replies. That address returns nothing at all until a shared secret is configured, so a half-finished setup never leaves an open endpoint.</p>' +
          '<p><b>Without it:</b> everything falls back to email. Codes, confirmations and reminders are sent, just on a channel fewer patients open.</p>' +
          '<h2>The rest</h2>' +
          '<p>The professional-licence registry, the clinical-history archives and third-party availability follow the same shape: configured, they add a capability; unconfigured, the screen that used them simply does not offer that assistance. <b>Email</b> is the eighth: a domain and an API key, and without them the site never blocks, it just does not send.</p>' +
          '<h2>Degrading is part of the contract</h2>' +
          '<p>A capability with no connector must leave the product usable, and every connector ships with the test that proves it. No registry means the field is typed by hand. No record system means appointments live only here. A country with none of these connectors still gets a working appointment system on day one, and adds the rest as the agreements arrive.</p>'
      },

      'writing-connector': {
        title: 'Writing a connector',
        lead: 'A connector is a folder with a manifest and one class. If your country’s registry answers an HTTP call, writing one takes about an afternoon and needs no fork of the project.',
        body:
          '<h2>The shape</h2>' +
          '<p>A connector is a directory under <code>app/connectors/</code> containing three things: a manifest declaring what it is, an implementation that talks to the outside world, and a thin adapter implementing the capability’s interface. Nothing else in the codebase needs to know your country exists.</p>' +
          '<pre><code>app/connectors/aadhaar/\n  __init__.py\n  connector.json   id, country, capability, config_keys, description\n  aadhaar.py       the HTTP client\n  adapter.py       implements IdentityVerificationConnector</code></pre>' +
          '<p>The manifest declares one capability out of the eight, a two-letter country code, and every configuration key the connector reads. That last list is what the panel and the command line use to report whether the connector is configured. They show the key names and never the values.</p>' +
          '<pre><code>python3 manage.py conn list\npython3 manage.py conn info &lt;id&gt;\npython3 manage.py conn enable &lt;id&gt; --set KEY=value\npython3 manage.py conn disable &lt;id&gt;</code></pre>' +
          '<h2>The interfaces</h2>' +
          '<ul>' +
            '<li><code>IdentityVerificationConnector</code> — <code>authenticate</code></li>' +
            '<li><code>InsuranceLookupConnector</code> — <code>available</code>, <code>lookup</code>, <code>cached</code></li>' +
            '<li><code>LicenseLookupConnector</code> — <code>search_by_license</code></li>' +
            '<li><code>EmrSyncConnector</code> — <code>push_appointment</code></li>' +
            '<li><code>SlotSourceConnector</code> — <code>slots_for_service</code></li>' +
            '<li><code>OtpTransportConnector</code> — <code>send</code></li>' +
            '<li><code>ClinicalHistoryLookupConnector</code> — <code>lookup_by_dni</code></li>' +
            '<li><code>EmailTransportConnector</code> — <code>send</code>, <code>missing_config</code>, <code>probe</code></li>' +
          '</ul>' +
          '<h2>Six rules</h2>' +
          '<ul>' +
            '<li><b>Read the capability’s interface first; it is the specification.</b> Each one is a handful of methods with a docstring saying what “not configured”, “not found” and “provider unavailable” have to mean. Implement that, nothing wider.</li>' +
            '<li><b>Fail with the shared errors.</b> Raise <code>ProviderUnavailable</code>, <code>IdentityNotFound</code>, <code>InvalidIdentity</code>, <code>EmrConflict</code> or <code>EmrRejected</code>, not a new exception type of your own. Every caller already handles those, which is what makes your country work without touching their code.</li>' +
            '<li><b>Ship a test mode.</b> A connector that can only be exercised against a live government endpoint cannot be tested, cannot be demonstrated, and cannot be reviewed. One flag, deterministic answers, no network. Every connector in the repository has one.</li>' +
            '<li><b>Degrade, never crash.</b> Unconfigured has to leave the product usable, and the pull request has to contain the test that proves it. This is the single rule the reviewer will check hardest.</li>' +
            '<li><b>Never print a secret.</b> Logs, error messages and the status screen may only say whether a secret is present.</li>' +
            '<li><b>One capability per connector.</b> A registry that answers both identity and coverage becomes two connectors that share a client.</li>' +
          '</ul>' +
          '<h2>What a pull request needs</h2>' +
          '<ul>' +
            '<li>The manifest, with its identifier equal to the directory name and a capability that actually exists.</li>' +
            '<li>The adapter, delegating to the implementation rather than containing it.</li>' +
            '<li>Three tests: the connector is discovered, the unconfigured case degrades as documented, and the test mode answers.</li>' +
            '<li>A row in the connectors documentation, honest about what is real and what is a stub.</li>' +
          '</ul>' +
          '<h2>Be honest about wiring</h2>' +
          '<p>The registry discovers connectors, enables them, holds their configuration and dispatches the calls: the product asks it for the connector of a capability and never imports one directly. Three places still choose on their own: the production identity login, the health-record sync and the delivery of verification codes. A new country that wants its identity provider on the login screen therefore also needs a few lines of glue there, following how Argentina does it.</p>' +
          '<p>That is stated here rather than discovered later. A pull request that moves one of those three behind the registry is welcome.</p>'
      }
    },

    es: {
      navDocs: 'Docs',
      docsNext: 'Seguí con',
      docsStatus: 'Estado',

      index: {
        title: 'Documentación de Human Rounds',
        lead: 'Human Rounds es una plataforma médica construida alrededor de la IA para hospitales, clínicas y centros de salud, públicos y privados. La IA hace el trabajo repetitivo alrededor de la consulta, como la entrevista al paciente, la lectura de órdenes en papel y la carga de datos, y el equipo de salud toma las decisiones. Hoy funciona en el Hospital de Pinamar, Argentina.',
        body:
          '<h2>Cómo transcurre una consulta</h2>' +
          steps([
            ['visit-before', 'Antes.', 'El paciente saca turno en el sitio, por WhatsApp o en la ventanilla, y la IA lee la foto de la orden.'],
            ['visit-door', 'En la puerta.', 'Mesa de entrada registra al paciente tipeando el número de documento, y escanearlo en la ventanilla es todavía un prototipo.'],
            ['visit-room', 'En el consultorio.', 'El médico abre la lista de pacientes del día, con un color de triage que sale de la entrevista y un resumen de la historia preparado antes de la consulta.'],
            ['visit-after', 'Después.', 'El turno pasa a la historia clínica: lo envía el servidor y lo reintenta solo, o lo carga en un clic una extensión del navegador donde el sistema de historia clínica no le da entrada a un servidor.']
          ]) +
          '<h2>Qué activa cada instalación</h2>' +
          '<p>Cada función de IA necesita una clave de IA y cada canal necesita su conector, así que cada instalación elige. El Hospital de Pinamar usa los turnos y el panel todos los días y carga los turnos en la historia clínica con la extensión del navegador; el WhatsApp a pacientes está apagado ahí. Cada página dice qué está construido y qué es un prototipo.</p>' +
          '<p>También en el producto: diez idiomas de interfaz, una cuenta del paciente que guarda turnos y resultados de estudios en un solo lugar, y un servidor MCP para que el asistente de IA del propio paciente le saque turno.</p>' +
          '<h2>Lo que no es</h2>' +
          '<p><b>No diagnostica.</b> Todo lo que sale de la IA es una propuesta que una persona aprueba, rechaza o corrige, y la historia clínica sigue siendo la fuente de verdad. Las reglas de triage pueden subir la urgencia de un paciente, nunca bajarla.</p>' +
          '<p><b>Todavía no está medido.</b> Acá no vas a encontrar una mejora en tiempos de espera, ausentismo ni costos: el sistema no lleva el tiempo suficiente en ningún lado como para tener ese dato.</p>' +
          '<h2>Probalo o instalalo</h2>' +
          '<p>La <a href="https://demo.humanrounds.org/?lang=es">demo</a> es una instalación completa de un pueblo ficticio, que se regenera todos los días. Para levantarlo en tu máquina, empezá por <a href="/docs/install">Instalación</a>. La documentación y la hoja de ruta están en <a href="https://github.com/visualpharm/human-rounds" rel="noopener">GitHub</a> bajo Apache-2.0; el código de la aplicación es AGPL-3.0 y se publica ahí módulo por módulo, después de una revisión de privacidad y seguridad.</p>'
      },

      'pre-consult': {
        title: 'Entrevista previa',
        lead: 'El paciente escanea un QR y contesta en su propio celular, de a una pregunta. El médico lee las respuestas antes de que entre.',
        status: 'Funcionando. Se activa médico por médico y necesita una clave de IA.',
        body:
          steps([
            ['step-scan', 'Escanear.', 'En la puerta hay un cartel con el QR del médico. El mismo enlace llega con la confirmación del turno.'],
            ['step-question', 'De a una pregunta.', 'Cada pantalla pregunta una sola cosa; las respuestas más comunes están a un toque.'],
            ['step-voice', 'O decirlo.', 'Cualquier respuesta se puede escribir o dictar.'],
            ['step-doctor', 'El médico lee antes.', 'Un color de triage y un resumen corto esperan en la lista del médico para ese turno.']
          ]) +
          question('¿Por qué venís hoy?', [
            ['intake-pain', 'Dolor'], ['intake-fever', 'Fiebre'], ['intake-cough', 'Tos'], ['intake-checkup', 'Control']
          ]) +
          '<h2>Cómo funciona</h2>' +
          '<ul>' +
            '<li><b>Sin instalar ninguna app.</b> El paciente entra con su cuenta; donde no se puede, alcanza con el número de documento.</li>' +
            '<li><b>La IA repregunta</b> lo que preguntaría un médico sobre ese motivo, y ahí para. No le hace un cuestionario fijo a alguien que ya contestó.</li>' +
            '<li><b>La confirmación del médico hace el papel.</b> Cuando la entrevista termina en una receta o una orden, el médico la confirma y el documento queda listo para imprimir.</li>' +
          '</ul>' +
          '<h2>Dónde no se le cree al modelo</h2>' +
          '<p>Las banderas rojas son <b>código determinista</b> fuera de las instrucciones del modelo. Ciertas respuestas suben el triage sin importar qué concluyó el modelo. El modelo puede subir la urgencia de un paciente; nunca puede bajarla del piso que fijan las reglas.</p>' +
          '<p>El médico ve las respuestas crudas al lado del resumen, así un resumen equivocado se nota en vez de pasar desapercibido.</p>' +
          '<h2>Editar lo que pregunta</h2>' +
          '<p>El equipo edita las instrucciones de la entrevista en el panel, en Instrucciones de IA. Ahí se definen las preguntas que hace y la orden y la receta que redacta.</p>'
      },

      'referral-orders': {
        title: 'Órdenes leídas por IA',
        lead: 'El paciente le saca una foto a la orden en papel, y la IA la lee, aunque esté escrita a mano, y propone especialidad, médico y horario. El equipo aprueba o rechaza la propuesta con un clic.',
        status: 'Funcionando. Necesita una clave de IA; sin ella la solicitud llega igual con su foto y el equipo lee la orden.',
        body:
          shot('referral-orders-es.png', 'La cola de solicitudes con la lectura de la IA',
               'Cada solicitud llega con la lectura de la IA, la foto de la orden y un clic para aprobar.') +
          '<h2>Qué saca del papel</h2>' +
          '<ul>' +
            '<li>La <b>especialidad o el estudio</b> pedido, cruzado contra el catálogo de lo que esta instalación realmente ofrece.</li>' +
            '<li>El <b>diagnóstico</b> y las <b>prácticas</b> escritas en la orden.</li>' +
            '<li>La <b>fecha de emisión</b>, que es lo que hace que una orden esté vencida.</li>' +
            '<li>Si está <b>firmada y sellada</b>.</li>' +
          '</ul>' +
          '<h2>Qué ve el equipo</h2>' +
          '<p>Cada solicitud llega con un veredicto en castellano, <b>parece correcta</b> o <b>dudosa</b>, junto con los campos que extrajo la IA y la foto de donde los sacó. Nadie tiene que abrir otro visor para chequear un dato.</p>' +
          '<p>Cada orden recibe <b>una sola lectura</b>, una pasada de un modelo. Sus instrucciones se editan desde el panel, y cuando las lecturas coinciden la cola entera se resuelve de a tandas.</p>' +
          '<h2>Un rechazo trae el paso siguiente</h2>' +
          '<p>Al paciente nunca le llega un error pelado. Una orden vencida vuelve con qué hacer al respecto; una especialidad equivocada vuelve con el enlace a la correcta; una foto ilegible vuelve con el enlace para subir otra. Los motivos de rechazo son una <b>lista curada</b>, así la respuesta es la misma venga de donde venga.</p>'
      },

      'prepared-clinician': {
        title: 'El médico llega preparado',
        lead: 'Antes del primer paciente del día, la lista ya está leída: un color de triage por fila, el motivo en palabras del paciente y un resumen armado con la historia clínica.',
        status: 'La lista de pacientes del día funciona en la instalación de Pinamar. El color de triage y el resumen de la historia funcionan en el producto y necesitan la entrevista y una clave de IA. Leer antecedentes de un sistema de historia clínica externo está planeado.',
        body:
          shot('prepared-clinician-es.png', 'La lista de pacientes de hoy con un resumen previo abierto',
               'La lista del día a la izquierda; a la derecha, el resumen previo del paciente elegido.') +
          '<h2>Qué trae el resumen</h2>' +
          '<ul>' +
            '<li><b>El motivo</b>, tomado de la entrevista previa, en palabras del paciente.</li>' +
            '<li><b>Los antecedentes que importan</b> para la consulta de hoy.</li>' +
            '<li><b>La medicación actual.</b></li>' +
            '<li><b>Tendencias</b>, cuando hay mediciones repetidas para graficar.</li>' +
            '<li><b>La última consulta</b> y qué se cambió en ella.</li>' +
          '</ul>' +
          '<h2>De dónde sale</h2>' +
          '<p>El resumen se arma con lo que la instalación tiene del paciente más la entrevista previa, y se <b>prepara antes de la consulta</b>, hasta un día y medio antes, así el médico no lo espera. Las series numéricas las extrae el código sin el modelo, así un gráfico no puede mostrar un número que nadie registró.</p>' +
          '<h2>Es un borrador</h2>' +
          '<p>El resumen dice en pantalla que lo escribió una IA. La historia clínica original está a un clic, y lo que queda asentado es la nota del médico.</p>'
      },

      'scan-to-register': {
        title: 'Registro por escaneo',
        lead: 'Una cámara en la ventanilla lee el código del documento y el QR de la credencial, y completa el registro en la historia clínica. Un formato de credencial que nadie vio antes se aprende una vez y después se reconoce solo.',
        status: 'Prototipo. Construido y probado, todavía no en producción.',
        body:
          shot('scan-to-register-es.png', 'La pantalla de registro en la ventanilla con un documento leído',
               'El documento se lee en la ventanilla y los campos entran a la historia clínica sin tipear.') +
          '<h2>Qué lee</h2>' +
          '<ul>' +
            '<li>El código de barras del DNI. El número, el sexo y la fecha de nacimiento son confiables, y los nombres con acento salen aproximados, porque el código es ASCII simple.</li>' +
            '<li>El QR de la credencial de la obra social, que cada prestador diseña a su manera.</li>' +
            '<li>Una foto de la tarjeta, cuando la cámara del celular o la red no funcionan. Si el código de la foto no decodifica, un modelo de visión lee la imagen.</li>' +
          '</ul>' +
          '<h2>Aprender una credencial desconocida</h2>' +
          '<p>Un QR que no se reconoce pasa por cuatro etapas, y <b>el modelo es recién la última</b>: prestadores conocidos, después reglas aprendidas en escaneos anteriores, después una lectura estructural de los campos crudos, y recién ahí una llamada al modelo. Lo que el modelo deduce se guarda como regla, así el próximo paciente con esa credencial entra al instante y sin costo.</p>' +
          '<h2>El paciente se puede registrar solo</h2>' +
          '<p>El mismo lector corre en el celular del paciente, que enfoca un código denso muchísimo mejor que una webcam de escritorio. El auto-registro cae en una cola en la ventanilla, donde mesa de entrada lo confirma contra la historia clínica.</p>' +
          '<p>Este lector de ventanilla es distinto del registro con foto del documento que se describe en <a href="/docs/booking-and-queue">Turnos</a>, que es parte del producto.</p>'
      },

      'record-handoff': {
        title: 'Envío a la historia clínica',
        lead: 'Un turno aprobado tiene que llegar a la historia clínica. O lo envía el servidor y lo reintenta hasta que entra, o lo carga en un clic una extensión del navegador donde el sistema no le da entrada a un servidor.',
        status: 'Funcionando en la instalación de Pinamar con la extensión del navegador. El envío por servidor con reintentos está construido y apagado ahí.',
        body:
          shot('health-record-handoff-es.png', 'La cola de envíos a la historia clínica reintentando',
               'La cola se vacía sola. Nadie vuelve a cargar un turno porque un sistema se cayó.') +
          '<h2>Nada se rompe por una integración</h2>' +
          '<p>La regla es que <b>primero se guarda acá</b>. Cuando el equipo aprueba, el turno ya existe, y el envío corre como un trabajo en segundo plano. Un envío fallido queda como una fila en una cola con hora de reintento, así la ventanilla nunca ve un error que tenga que interpretar.</p>' +
          '<p>Lo mismo vale para el mail y los mensajes: si falta una clave se saltea la notificación, nunca se cae el turno.</p>' +
          '<h2>La extensión del navegador</h2>' +
          '<p>Algunos sistemas de historia clínica no le dan a un servidor dónde escribir. Para esos, una extensión en el navegador del equipo toma los turnos aprobados de Human Rounds y carga cada uno en la pantalla del propio sistema, con la sesión de quien está trabajando. Así trabaja el Hospital de Pinamar.</p>' +
          '<h2>Qué se escribe</h2>' +
          '<p>El paciente, el profesional, el servicio y el horario, mapeados a los identificadores de la historia clínica. A los pacientes que ya existen ahí se los reconoce en vez de duplicarlos.</p>' +
          '<h2>Cuando los dos no coinciden</h2>' +
          '<p>Un turno también se puede mover o cancelar dentro de la historia clínica. Una sincronización de vuelta lee esos cambios, así el panel no sigue ofreciendo un horario que ya no existe.</p>'
      },

      booking: {
        title: 'Turnos',
        lead: 'Cómo un paciente consigue un turno, desde las primeras letras que tipea hasta el recordatorio del día anterior.',
        status: 'Funcionando en la instalación de Pinamar.',
        body:
          shot('booking-es.png', 'Médicos de cardiología, cada uno con su primer horario libre y Más horarios', '') +
          '<h2>Encontrar el servicio</h2>' +
          '<p>El paciente escribe lo que busca y la búsqueda contesta desde las primeras letras, en el hospital y en todos los centros de salud a la vez. Compara raíces de palabra, así <i>cardio</i> encuentra cardiología y <i>traumato</i> encuentra traumatología, y busca en especialidades, en nombres de servicio y en los profesionales.</p>' +
          '<p>Lo que nunca hace es inventar una opción. Un servicio por orden de llegada aparece dicho así y lleva a los horarios de atención en lugar de un calendario. Un servicio que la instalación no ofrece lo dice y muestra los que sí.</p>' +
          '<h2>Que le ofrezcan un horario</h2>' +
          '<ul>' +
            '<li><b>Los horarios son reales.</b> Salen de la agenda del profesional, menos lo ya tomado, menos los cierres de ese día. No se ofrece nada que después la ventanilla tenga que deshacer.</li>' +
            '<li><b>El más cercano primero, agrupado por día.</b> El paciente ve la primera fecha que existe y desde ahí camina para adelante.</li>' +
            '<li><b>El horario elegido queda reservado</b> mientras termina: tres minutos para quien ya entró con su cuenta, diez para quien todavía tiene que entrar. Dos personas no pueden tomar el mismo, y un trámite abandonado libera el horario solo.</li>' +
            '<li><b>El primer turno que se muestra es el más temprano, y los demás vienen después.</b> Toda pantalla que promete un horario lleva a un flujo que de verdad puede darlo.</li>' +
          '</ul>' +
          '<h2>Tres puertas, un mismo turno</h2>' +
          '<p>Se puede sacar turno <b>en el sitio</b>, <b>en el chat</b> de la esquina de la página o <b>por WhatsApp</b>: el asistente hace las mismas preguntas y produce la misma solicitud. El chat necesita una clave de IA y WhatsApp necesita su conector; una puerta que no está conectada no se muestra. Una conversación que arranca en WhatsApp se ata con un código corto a la cuenta que ya está logueada en el sitio, así nadie dicta el número de documento dos veces.</p>' +
          '<p>El asistente de IA del propio paciente también puede sacar turno, por un servidor MCP, con un token que el paciente emite desde su cuenta.</p>' +
          '<p>Entre por donde entre, la identidad sale de la sesión y nunca de lo que dice el mensaje. El que escribe «saco turno para mi mamá» tiene que estar logueado como alguien que puede hacerlo.</p>' +
          '<h2>La cuenta</h2>' +
          '<p>Donde la instalación lleva sus propias cuentas, registrarse es una foto del documento, frente y dorso. Los datos se leen de ahí y la cobertura se busca en el padrón nacional en vez de preguntarla. Lo que el padrón no contesta queda editable a mano: ningún campo se traba porque una consulta falló. Donde un portal de la ciudad ya conoce a sus vecinos, como en Pinamar, el paciente llega con la sesión del portal y no hay una segunda cuenta que crear.</p>' +
          '<h2>Antes de la consulta</h2>' +
          '<ul>' +
            '<li><b>Una confirmación al momento</b>, con la dirección de ese centro en particular, la fecha en palabras y qué llevar.</li>' +
            '<li>Cada servicio tiene sus propias instrucciones de preparación, como ayuno, estudios previos o llegar antes. Se escriben una sola vez para el servicio, así el sitio, el mail y la ventanilla dicen lo mismo.</li>' +
            '<li><b>Un recordatorio el día antes</b>, por mail, y por WhatsApp donde está conectado, que hace una pregunta de sí o no. Contestar confirma o cancela; al paciente no se le pide nada más.</li>' +
          '</ul>' +
          '<h2>Cancelar y la lista de espera</h2>' +
          '<p>Se cancela desde el mail, desde el recordatorio o desde la propia cuenta. Un turno liberado no queda ahí: se le ofrece automáticamente al próximo de la lista de espera de ese servicio, y la oferta vence para que siga al siguiente si nadie la toma.</p>' +
          '<p>La lista de espera existe porque la respuesta honesta a «no hay nada hasta octubre» no es mandar al paciente a su casa. Se anota una vez y le avisan cuando se libera algo.</p>' +
          '<h2>Cuando la respuesta es no</h2>' +
          '<p>Un rechazo siempre trae el paso siguiente concreto, con un link a la página que corresponde. Una orden que no se pudo leer trae la indicación de volver a sacarle la foto, con las partes que faltaban dichas por su nombre. Un servicio sin disponibilidad trae la lista de espera y el centro más cercano que sí tiene. Un paciente que ya llegó al máximo de turnos ve el turno que tiene, con la opción de moverlo.</p>' +
          '<h2>Dos reglas que conviene saber</h2>' +
          '<p><b>Lo que es por orden de llegada sólo ofrece turno para el mismo día.</b> Si un servicio se atiende por demanda espontánea, ninguna pantalla le promete un horario para otro día.</p>' +
          '<p><b>Cuántos turnos puede tener un paciente a la vez es un número</b>, que se resuelve por médico, después por servicio y después por instalación. Kinesiología sale con diez porque un tratamiento son diez sesiones; casi todo lo demás sale con uno. Aplica a lo que el paciente saca solo, nunca a lo que le carga la ventanilla.</p>'
      },

      'staff-panel': {
        title: 'La ventanilla de recepción y el panel del equipo',
        lead: 'Todo lo que piden los pacientes llega a una sola lista en el panel del equipo. La IA lee primero cada pedido, y el equipo toma todas las decisiones.',
        status: 'Funcionando en la instalación de Pinamar.',
        body:
          shot('referral-orders-es.png', 'La lista de Solicitudes, con la lectura de la IA de cada orden') +
          '<p>Cada solicitud cae en una sola lista, la más vieja primero, con la lectura de la orden ya hecha al lado: qué estudio pide, a qué especialidad corresponde, si están la firma y la matrícula del profesional. La persona de la ventanilla aprueba, rechaza, o corrige y aprueba.</p>' +
          '<p>Al aprobar una solicitud se da el turno, se envía a la historia clínica y se le avisa al paciente por mail. Si la historia clínica está caída, el turno y el aviso salen igual, y la historia recibe el turno más tarde. Detalle: <a href="/docs/health-record-handoff">Envío a la historia clínica</a>.</p>' +
          '<p>Para rechazar una solicitud, el equipo elige un motivo de una lista corta. El paciente lee ese motivo y sabe qué tiene que corregir, por eso sale de la lista y no se escribe a mano. Cuando un motivo nuevo se repite, la administración lo agrega a la lista en el panel.</p>' +
          '<h2>Los pacientes de hoy</h2>' +
          '<p>Esta pantalla muestra el día: quién viene, a qué hora, con qué profesional, con qué cobertura y si contestó el recordatorio. El equipo agrega a quien llega sin turno, así la lista coincide con la gente que está en la sala de espera.</p>' +
          '<h2>Agendas y calendario</h2>' +
          '<ul>' +
            '<li>Cada profesional tiene una agenda con días, horarios, duración del turno, centro y servicios.</li>' +
            '<li>El equipo puede cargar excepciones a una agenda, como un feriado, una capacitación o una tarde en otro centro. El sitio deja de ofrecer esos horarios apenas se cargan.</li>' +
            '<li>La ventanilla y los pacientes ven el mismo calendario, así nadie tiene que copiar turnos entre dos sistemas.</li>' +
            '<li>Un profesional que se va y tiene turnos registrados se deshabilita en lugar de eliminarse, así su historia sigue legible.</li>' +
          '</ul>' +
          '<h2>Quién ve qué</h2>' +
          '<p>El producto viene con cinco roles, y un endpoint nuevo queda cerrado para todos hasta que se abre a propósito:</p>' +
          '<ul>' +
            '<li>La administración ve todo, incluidos usuarios, servicios y configuración.</li>' +
            '<li>Admisión atiende las solicitudes y los pacientes de hoy, y saca turnos en nombre de un paciente.</li>' +
            '<li>Quien maneja las agendas edita agendas, excepciones y días cerrados.</li>' +
            '<li>Un profesional ve su propia agenda y sus pacientes, con la entrevista previa y el resumen de la historia.</li>' +
            '<li>Quien tiene el rol de reportes ve los números y ningún dato identificatorio más allá de lo que un reporte necesita.</li>' +
          '</ul>' +
          '<p>Cada instalación suma sus propios roles en la pantalla Roles y permisos. El equipo entra con contraseña y, si quiere, con un segundo factor o una passkey. Donde un portal de la ciudad da el ingreso al equipo, como en Pinamar, el ingreso lo maneja el portal. La sesión es la única fuente de identidad en todo el producto.</p>' +
          '<h2>Reportes</h2>' +
          '<p>Cada reporte contesta una pregunta en una oración arriba de su gráfico. Los reportes muestran cuánto de la capacidad ofrecida se usó, quién no vino y a qué servicios, y cuánta atención dada a pacientes con cobertura nunca se le facturó a la obra social.</p>' +
          '<h2>Configuración y estado del sistema</h2>' +
          '<p>Idiomas, ubicación, los textos del sitio, las instrucciones de la IA y las claves se editan en el panel, sin volver a desplegar. El panel muestra si cada clave está cargada y nunca muestra su valor. Una pantalla de estado muestra qué integraciones están contestando ahora mismo, entre ellas la historia clínica, el padrón de cobertura, WhatsApp, el mail y el proveedor de IA.</p>'
      },

      install: {
        title: 'Instalación',
        lead: 'Human Rounds corre en un contenedor junto a una base Postgres y no necesita caché ni broker de mensajes. En el primer arranque, un asistente escribe el paquete de datos de la instalación.',
        body:
          '<h2>Qué hace falta</h2>' +
          '<ul>' +
            '<li><b>Docker</b> con el plugin compose, o Python 3.12 y Postgres 16 en la máquina.</li>' +
            '<li>Un dominio y un proxy inverso para el TLS, si el sitio va a ser público. La aplicación habla HTTP común en un puerto.</li>' +
            '<li>Una <b>clave de IA</b>, sólo para las funciones que leen papeles, entrevistan pacientes o resumen una historia. Todo lo demás anda sin eso.</li>' +
          '</ul>' +
          '<h2>Levantarlo</h2>' +
          '<p>El repositorio de la aplicación todavía no es público: sus módulos llegan al <a href="https://github.com/visualpharm/human-rounds" rel="noopener">repositorio público</a> de a uno, después de una revisión de privacidad y seguridad. El acceso al código completo se da a pedido por <a href="/#contact">Contacto</a>. Con el código, un solo comando instala todo:</p>' +
          '<pre><code>git clone &lt;repository-url&gt; human-rounds\ncd human-rounds\n./install.sh</code></pre>' +
          '<p><code>install.sh</code> revisa Docker, crea <code>.env</code> a partir de <code>.env.example</code>, levanta la aplicación y Postgres con Docker Compose, espera a que los dos estén sanos e imprime la dirección del asistente. Lo mismo a mano:</p>' +
          '<pre><code>cp .env.example .env\ndocker compose up -d --build\n# then open http://localhost:7700/setup</code></pre>' +
          '<p>Logs: <code>docker compose logs -f app</code>. Apagar: <code>docker compose down</code>.</p>' +
          '<p>El <b>asistente de instalación</b> tiene siete pasos: Bienvenida, Ubicación, Paquete de datos, Idiomas, Cuenta de administración, Claves de API (opcional) y Listo. Recién escribe en la base en el último, así un setup abandonado no deja nada.</p>' +
          '<h2>Sin Docker</h2>' +
          '<pre><code>apt-get install poppler-utils ffmpeg postgresql-client tesseract-ocr tesseract-ocr-spa tesseract-ocr-eng\npip install -r requirements.txt\nDATABASE_URL=postgresql://user:password@localhost/humanrounds TURNOS_ASGI=1 PORT=7700 python3 asgi_main.py</code></pre>' +
          '<p><code>poppler-utils</code> convierte en imagen una orden que llega en PDF antes de que la lea la IA, <code>ffmpeg</code> convierte los mensajes de voz de los pacientes, <code>tesseract-ocr</code> lee el texto de los documentos subidos y <code>postgresql-client</code> saca los dumps de la base para los backups. El esquema se crea en el primer arranque.</p>' +
          '<h2>Tamaño del servidor</h2>' +
          '<p>Una máquina virtual chica alcanza para arrancar con un hospital y sus centros de salud. Todavía no hay cifras de carga publicadas. Las funciones de IA las cobra aparte el proveedor de IA, por uso. No hay Redis ni broker de mensajes para desplegar: los trabajos de fondo esperan en una cola dentro del mismo Postgres.</p>' +
          '<h2>Backups</h2>' +
          '<p>El backup incluido cifra el dump de la base y los archivos subidos (fotos y PDF de órdenes, fotos de documentos) y manda los dos a un almacenamiento compatible con S3 que elijas. Lo subido es lo único que un dump de la base no recupera, así que su directorio tiene que estar en un volumen con backup.</p>' +
          '<h2>Qué corre de fondo</h2>' +
          '<p>Una cola de trabajos guardada en el mismo Postgres hace lo que nadie dispara. Por defecto corre dentro del proceso web; una instalación con más carga la levanta como un worker aparte. Los trabajos: mandar los recordatorios del día antes, re-ofrecer un turno liberado a la lista de espera, reintentar los turnos que rechazó la historia clínica, preparar los resúmenes de historia antes del consultorio, sacar backups fuera de la máquina y mirar si el proveedor de IA está contestando. Cada uno se apaga con una opción, y si uno falla degrada sólo lo suyo.</p>' +
          '<h2>El paquete de datos</h2>' +
          '<p>Todo lo propio de un pueblo, como centros, servicios, profesionales, especialidades, preparaciones y los textos del sitio, vive en un <b>paquete de datos</b> apilado sobre uno de país y uno global. Sólo escribís lo que difiere de la capa de abajo. Actualizar el software no lo toca, y una segunda instalación tiene su propio paquete sobre el mismo código.</p>' +
          '<h2>Actualizar</h2>' +
          '<p>Traés los cambios y volvés a desplegar. La base se migra sola al arrancar, sólo hacia adelante, y se niega a correr dos veces la misma migración. Tu paquete de datos, tu configuración y lo subido viven afuera de la imagen y sobreviven intactos. Igual sacá el dump antes.</p>' +
          '<h2>Módulos</h2>' +
          '<p>Los turnos y la entrevista previa son módulos separados. Una instalación puede apagar el módulo que no necesita, y uno nuevo se enchufa al mismo núcleo: el núcleo es dueño de la cuenta, la sesión, los roles y el paquete de datos, y el módulo es dueño de sus rutas y sus pantallas.</p>' +
          '<h2>La configuración y dónde vive</h2>' +
          '<p>Del entorno, el proceso sólo necesita la conexión a la base y su puerto. Todo lo que la institución cambia después, incluidos idiomas, ubicación, claves, los textos y las instrucciones de la IA, se edita desde el panel y tiene efecto sin volver a desplegar. Los conectores se activan desde la línea de comandos; ver <a href="/docs/connectors">Conectores</a>. Los secretos se escriben, no se leen: el panel dice si una clave está o no está, y nada más.</p>'
      },

      connectors: {
        title: 'Conectores',
        lead: 'Identidad, cobertura, historia clínica y mensajería funcionan distinto en cada país. Cada una vive detrás de una interfaz chica, así que sumar un país es sumar conectores al proyecto. Sin ningún conector, Human Rounds igual funciona como sistema de turnos.',
        body:
          '<h2>Las ocho cosas que puede ser un conector</h2>' +
          '<ul>' +
            '<li>Un conector de identidad verifica a una persona contra el sistema nacional de identidad.</li>' +
            '<li>Un conector de cobertura averigua a qué obra social o sistema público pertenece el paciente.</li>' +
            '<li>Un conector de historia clínica escribe los turnos en el sistema de registro de la institución.</li>' +
            '<li>Un conector de antecedentes lee lo que ya existe de ese paciente, incluidos archivos anteriores al sistema actual.</li>' +
            '<li>Un conector de registros profesionales confirma que una matrícula existe y está activa.</li>' +
            '<li>Un conector de mensajería usa el canal que la gente de ese país realmente contesta.</li>' +
            '<li>Un conector de disponibilidad muestra turnos que viven en el sistema de otra organización.</li>' +
            '<li>Un conector de mail manda confirmaciones y recordatorios por un proveedor de correo.</li>' +
          '</ul>' +
          '<p>Argentina trae conectores para la mayoría. La historia clínica no tiene uno por defecto: cada instalación elige el suyo. Los archivos de antecedentes son stubs. Abajo están los cuatro que una institución suele prender primero, y exactamente qué tiene que conseguir para hacerlo.</p>' +
          '<p>Un conector se activa desde la línea de comandos, y <code>conn list</code> muestra cuáles están configurados:</p>' +
          '<pre><code>python3 manage.py conn enable &lt;id&gt; --set KEY=value\npython3 manage.py conn list</code></pre>' +
          '<h2>Identidad</h2>' +
          '<p>Deja que el paciente entre como él mismo, verificado contra el proveedor nacional de identidad, en vez de una contraseña que después hay que resetear por teléfono.</p>' +
          '<p><b>Qué necesita la institución:</b> estar registrada ante el proveedor nacional de identidad, que en Argentina es el trámite del propio municipio con el registro. Ese registro devuelve un identificador de cliente y un secreto, y toma la dirección de retorno de tu instalación. Con esos tres valores cargados aparece el botón de ingreso.</p>' +
          '<p><b>Mientras no lo tenés:</b> un modo de prueba corre todo el flujo de ingreso contra identidades sintéticas, sin salir a la red, así las pantallas se revisan y se muestran mientras el papeleo avanza. <b>Sin esto:</b> queda el ingreso con contraseña. El producto no deja que una instalación se quede sin ninguna forma de entrar.</p>' +
          '<h2>Cobertura</h2>' +
          '<p>Contesta «en qué obra social está hoy esta persona» desde el padrón nacional, al registrarse y otra vez al momento del turno. Es lo que hace posible el recupero, porque el paciente que dice no tener cobertura muchas veces la tiene.</p>' +
          '<p><b>Qué necesita la institución:</b> nada, para empezar. Hay una consulta pública que no pide credenciales y viene prendida. Una cuenta de servicio en el padrón del ministerio da más límite y una interfaz documentada, y conviene pedirla cuando el volumen lo justifica.</p>' +
          '<p><b>Sin esto:</b> el paciente tipea su obra social y su número de afiliado a mano, como hace hoy en cualquier ventanilla.</p>' +
          '<h2>La historia clínica</h2>' +
          '<p>Empuja cada turno aprobado al sistema de registro clínico de la institución, para que la consulta exista donde el médico trabaja de verdad y no sólo en Human Rounds.</p>' +
          '<p><b>Qué necesita la institución:</b> la dirección de su instancia, un usuario de servicio con su contraseña creado ahí adentro, y el identificador propio de la institución en ese sistema. Los profesionales y las especialidades que ofrecés tienen que existir también de aquel lado. Hacerlos coincidir es la mayor parte del trabajo, y se hace una sola vez.</p>' +
          '<p><b>Sin esto, o cuando se cae:</b> aprobar igual da el turno e igual le avisa al paciente. La escritura queda encolada y se reintenta sola cada pocos minutos, y a un sistema que está rechazando no se lo martilla. Nada de lo que hace un paciente o una recepcionista se traba porque la historia clínica no esté. También se puede apagar a propósito, que es lo que hace el primer día una institución que está evaluando el producto.</p>' +
          '<h2>WhatsApp</h2>' +
          '<p>En buena parte del mundo es el único canal que el paciente lee de verdad. Lleva el código de verificación al crear la cuenta, el recordatorio del día antes y la propia conversación para sacar turno.</p>' +
          '<p><b>Cómo conectarlo.</b> La <b>API oficial de Meta</b> es el camino de producción. Pide una cuenta de empresa, un número verificado y un token de acceso, y lleva las conversaciones y, con una plantilla de autenticación, los códigos de verificación. Una <b>pasarela propia</b>, un segundo contenedor vinculado a un teléfono por QR, existe sólo para desarrollo.</p>' +
          '<p><b>Qué necesita la institución:</b> un número de teléfono que sea de la institución y no de una persona, y una dirección de webhook en tu instalación para las respuestas que entran. Esa dirección no devuelve absolutamente nada hasta que se configura un secreto compartido, así una instalación a medio hacer nunca deja un endpoint abierto.</p>' +
          '<p><b>Sin esto:</b> todo cae al mail. Códigos, confirmaciones y recordatorios salen igual, sólo que por un canal que abren menos pacientes.</p>' +
          '<h2>Lo demás</h2>' +
          '<p>El registro de matrículas, los archivos de historia clínica y la disponibilidad de terceros siguen la misma forma: configurados suman una capacidad; sin configurar, la pantalla que los usaba simplemente no ofrece esa ayuda. El <b>mail</b> es el octavo: un dominio y una clave, y sin eso el sitio nunca se traba, solamente no manda.</p>' +
          '<h2>Degradar es parte del contrato</h2>' +
          '<p>Una capacidad sin conector tiene que dejar el producto usable, y cada conector viene con el test que lo demuestra. Sin padrón, el campo se tipea a mano. Sin sistema de registro, los turnos viven sólo acá. Un país sin ninguno de estos conectores igual tiene un sistema de turnos andando desde el primer día, y suma el resto a medida que llegan los acuerdos.</p>'
      },

      'writing-connector': {
        title: 'Escribir un conector',
        lead: 'Un conector es una carpeta con un manifiesto y una clase. Si el registro de tu país contesta una llamada HTTP, escribir uno lleva más o menos una tarde y no necesita un fork del proyecto.',
        body:
          '<h2>La forma</h2>' +
          '<p>Un conector es un directorio dentro de <code>app/connectors/</code> con tres cosas: un manifiesto que declara qué es, una implementación que habla con el mundo exterior y un adaptador finito que implementa la interfaz de la capacidad. Nada más en el código necesita enterarse de que tu país existe.</p>' +
          '<pre><code>app/connectors/aadhaar/\n  __init__.py\n  connector.json   id, country, capability, config_keys, description\n  aadhaar.py       el cliente HTTP\n  adapter.py       implementa IdentityVerificationConnector</code></pre>' +
          '<p>El manifiesto declara una capacidad de las ocho, un código de país de dos letras y todas las claves de configuración que el conector lee. Esa última lista es lo que usan el panel y la línea de comandos para decir si el conector está configurado o no: los nombres de las claves se muestran, los valores nunca.</p>' +
          '<pre><code>python3 manage.py conn list\npython3 manage.py conn info &lt;id&gt;\npython3 manage.py conn enable &lt;id&gt; --set KEY=value\npython3 manage.py conn disable &lt;id&gt;</code></pre>' +
          '<h2>Las interfaces</h2>' +
          '<ul>' +
            '<li><code>IdentityVerificationConnector</code>: <code>authenticate</code></li>' +
            '<li><code>InsuranceLookupConnector</code>: <code>available</code>, <code>lookup</code>, <code>cached</code></li>' +
            '<li><code>LicenseLookupConnector</code>: <code>search_by_license</code></li>' +
            '<li><code>EmrSyncConnector</code>: <code>push_appointment</code></li>' +
            '<li><code>SlotSourceConnector</code>: <code>slots_for_service</code></li>' +
            '<li><code>OtpTransportConnector</code>: <code>send</code></li>' +
            '<li><code>ClinicalHistoryLookupConnector</code>: <code>lookup_by_dni</code></li>' +
            '<li><code>EmailTransportConnector</code>: <code>send</code>, <code>missing_config</code>, <code>probe</code></li>' +
          '</ul>' +
          '<h2>Seis reglas</h2>' +
          '<ul>' +
            '<li><b>Leé primero la interfaz de la capacidad: es la especificación.</b> Cada una son unos pocos métodos con un comentario que dice qué tienen que significar «sin configurar», «no encontrado» y «proveedor caído». Implementá eso y nada más ancho.</li>' +
            '<li><b>Fallá con los errores compartidos.</b> Levantá <code>ProviderUnavailable</code>, <code>IdentityNotFound</code>, <code>InvalidIdentity</code>, <code>EmrConflict</code> o <code>EmrRejected</code>, no un tipo de excepción nuevo tuyo. Todos los que llaman ya los manejan, y eso es lo que hace que tu país funcione sin tocar el código de nadie.</li>' +
            '<li><b>Traé un modo de prueba.</b> Un conector que sólo se puede ejercitar contra un endpoint estatal en vivo no se puede testear, ni mostrar, ni revisar. Una bandera, respuestas deterministas, cero red. Todos los conectores del repositorio tienen uno.</li>' +
            '<li><b>Degradá, no revientes.</b> Sin configurar tiene que dejar el producto usable, y el pull request tiene que traer el test que lo demuestra. Es la regla que el revisor va a mirar más fuerte.</li>' +
            '<li><b>Nunca imprimas un secreto.</b> Los logs, los mensajes de error y la pantalla de estado sólo pueden decir si el secreto está cargado.</li>' +
            '<li><b>Una capacidad por conector.</b> Un registro que contesta identidad y cobertura se vuelve dos conectores que comparten un cliente.</li>' +
          '</ul>' +
          '<h2>Qué tiene que traer un pull request</h2>' +
          '<ul>' +
            '<li>El manifiesto, con el identificador igual al nombre del directorio y una capacidad que exista.</li>' +
            '<li>El adaptador, delegando en la implementación en vez de contenerla.</li>' +
            '<li>Tres tests: que el conector se descubre, que el caso sin configurar degrada como está documentado y que el modo de prueba contesta.</li>' +
            '<li>Una fila en la documentación de conectores, honesta sobre qué es real y qué es un stub.</li>' +
          '</ul>' +
          '<h2>Sé honesto con el cableado</h2>' +
          '<p>El registro descubre conectores, los habilita, guarda su configuración y despacha las llamadas: el producto le pide el conector de una capacidad y nunca importa uno directo. Tres lugares todavía eligen por su cuenta: el ingreso con identidad en producción, la sincronización con la historia clínica y el envío de códigos de verificación. Un país nuevo que quiera su proveedor de identidad en la pantalla de ingreso necesita además unas líneas de pegamento ahí, siguiendo cómo lo hace Argentina.</p>' +
          '<p>Está dicho acá y no se descubre después. Un pull request que pase alguno de esos tres detrás del registro es bienvenido.</p>'
      }
    }
  };

  function currentId() {
    var host = document.querySelector('[data-docs-page]');
    return host ? host.getAttribute('data-docs-page') : null;
  }

  function renderNav(lang, id) {
    var box = document.querySelector('[data-docs-nav]');
    if (!box) return;
    var cur = id ? page(id) : null;
    var html = '<details open><summary>' + (cur ? cur[lang] : PAGES[0][lang]) + '</summary>';
    for (var g = 0; g < GROUPS.length; g++) {
      var grp = GROUPS[g];
      if (grp[lang]) html += '<p class="docs-nav-group">' + grp[lang] + '</p>';
      html += '<ul>';
      for (var i = 0; i < grp.items.length; i++) {
        var p = page(grp.items[i]);
        html += '<li><a href="' + p.href + '"' + (p.id === id ? ' aria-current="page"' : '') + '>' +
          p[lang] + '</a></li>';
      }
      html += '</ul>';
    }
    box.innerHTML = html + '</details>';
    // Phones get the list folded behind the current page's name.
    // On desktop the summary is hidden, so the list must be open there again.
    if (!window.matchMedia) return;
    var mq = window.matchMedia('(max-width: 900px)');
    var sync = function () {
      var fold = box.querySelector('details');
      if (fold) fold.open = !mq.matches;
    };
    sync();
    if (!box.dataset.foldWatch && mq.addEventListener) {
      box.dataset.foldWatch = '1';
      mq.addEventListener('change', sync);
    }
  }

  function renderBody(lang, id) {
    var host = document.querySelector('[data-docs-page]');
    var c = copy[lang][id];
    if (!host || !c) return;
    var html = '<h1>' + c.title + '</h1><p class="docs-lead">' + c.lead + '</p>';
    if (c.status) html += '<p class="docs-status"><b>' + (copy[lang].docsStatus || copy.en.docsStatus) + ':</b> ' + c.status + '</p>';
    html += c.body;

    var idx = -1;
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) idx = i;
    if (idx > -1 && idx < PAGES.length - 1) {
      var nxt = PAGES[idx + 1];
      html += '<p class="docs-next">' + copy[lang].docsNext + ': <a href="' + nxt.href + '">' +
        nxt[lang] + '</a></p>';
    }
    host.innerHTML = html;
    document.title = c.title + ' — Human Rounds';
  }

  // Merge translations from HR_COPY_DOCS (web/i18n-docs.js, {lang: {copy, pages,
  // groups}}) for docs; every language it carries becomes renderable.
  function mergeDocsTranslations() {
    if (!window.HR_COPY_DOCS) return;
    for (var lang in window.HR_COPY_DOCS) {
      var t = window.HR_COPY_DOCS[lang];
      if (t.copy) {
        if (!copy[lang]) copy[lang] = {};
        for (var key in t.copy) copy[lang][key] = t.copy[key];
      }
      if (t.pages) {
        for (var pageId in t.pages) {
          var p = page(pageId);
          if (p) p[lang] = t.pages[pageId];
        }
      }
      if (t.groups && Array.isArray(t.groups)) {
        for (var i = 0; i < t.groups.length && i < GROUPS.length; i++) {
          if (t.groups[i] && t.groups[i][lang]) GROUPS[i][lang] = t.groups[i][lang];
        }
      }
    }
  }
  function render(lang) {
    if (!copy[lang]) lang = 'en';
    var id = currentId();
    if (!id) return;
    renderNav(lang, id);
    renderBody(lang, id);
    // Decorate demo links with current language
    if (window.HumanRoundsI18n) {
      window.HumanRoundsI18n.decorateDemoLinks(document.querySelector('.docs-shell'));
    }
  }

  function initialLanguage() {
    // Use HumanRoundsI18n if available (set by landing.js)
    if (window.HumanRoundsI18n) {
      return window.HumanRoundsI18n.current() || 'en';
    }
    // Fallback: same logic as landing.js for standalone use
    var pathMatch = window.location.pathname.match(/^\/([a-z]{2})(?:\/|$)/);
    if (pathMatch) {
      var code = pathMatch[1];
      var LANGS = ['en', 'es', 'pt', 'fr', 'it', 'de', 'ru', 'uk', 'ja', 'zh'];
      if (LANGS.indexOf(code) !== -1) return code;
    }
    var params = new URLSearchParams(window.location.search);
    var langParam = params.get('lang');
    var LANGS = ['en', 'es', 'pt', 'fr', 'it', 'de', 'ru', 'uk', 'ja', 'zh'];
    if (langParam && LANGS.indexOf(langParam) !== -1) return langParam;
    var stored = localStorage.getItem('human-rounds-language');
    if (stored && LANGS.indexOf(stored) !== -1) return stored;
    if (navigator.languages) {
      for (var i = 0; i < navigator.languages.length; i++) {
        var browserlang = navigator.languages[i].toLowerCase().split('-')[0];
        if (LANGS.indexOf(browserlang) !== -1) return browserlang;
      }
    }
    return 'en';
  }

  window.addEventListener('human-rounds:language', function (event) { render(event.detail.lang); });

  function init() { mergeDocsTranslations(); render(initialLanguage()); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
