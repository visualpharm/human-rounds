/* Distinct English and Argentine-Spanish voices for the Human Rounds public site. */
(function () {
  var LANGS = [['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'], ['it', 'Italiano'], ['de', 'Deutsch'], ['ru', 'Русский'], ['uk', 'Українська'], ['ja', '日本語'], ['zh', '中文']];
  var copy = {
    en: {
      navHow: 'How it works',
      navRoadmap: 'Roadmap',
      navDocs: 'Docs',
      navGithub: 'GitHub',
      navDemo: 'Live demo',
      navContact: 'Contact',
      language: 'Español',

      heroTitle: 'Bookings and paperwork, done by AI',
      heroLead: 'For hospitals, clinics and health centres, Human Rounds books appointments, reads <a href="/docs/referral-orders">referral orders</a> and enters each visit in the <a href="/docs/health-record-handoff">health record</a>, so staff no longer type these by hand. Staff check and confirm each step. Hospital de Pinamar in Argentina uses it today. There is no licence fee.',
      heroLinkDemo: 'Live demo',
      heroLinkOpenSource: 'GitHub',
      heroLinkDocs: 'Docs',
      heroSlide1Caption: 'Patients find a service by typing the first letters of its name and see when the next visit is free.',
      heroSlide2Caption: 'Before the visit, the patient describes the problem in their own words and answers a few simple questions for the doctor.',
      heroSlide3Caption: 'The patient answers one simple question at a time, and the site suggests which appointment to book.',
      carouselPrev: 'Previous picture',
      carouselNext: 'Next picture',
      heroSlide1Label: 'Three letters typed in the search find the endocrinology clinic and its next visit',
      heroSlide2Label: 'A patient writes that their chest hurts and picks the kind of pain from three picture cards',
      heroSlide3Label: 'A patient says she has been pregnant for a while and books her prenatal check-up',
      heroS1T1: 'end',
      heroS1T2: 'Endocrinology',
      heroS1T3: 'Next visit: tomorrow, 3 PM',
      heroS2T1: 'My chest hurts',
      heroS2T2: 'Pressure',
      heroS2T3: 'Burning',
      heroS2T4: 'When I walk',
      heroS3T1: 'What happened?',
      heroS3T2: 'Just found out',
      heroS3T3: 'Pregnant for a while',
      heroS3T4: 'Book prenatal check-up',

      connTitle: 'Works with your country’s health systems',
      connTabsLabel: 'Connectors, desk and doctor, AI',
      connTabConnectors: 'Connectors',
      connTabDesk: 'Desk and doctor',
      connTabAi: 'AI',
      connCountry: 'Country',
      connCountryOther: 'Other country',
      connColName: 'Name',
      connColWhat: 'What it does',
      connColStatus: 'Status',
      connStatusLive: 'Live',
      connStatusProgress: 'Prototyped',
      connStatusPlanned: 'Planned',
      connRoleIdentity: 'Verifies who the patient is',
      connRoleCoverage: 'Checks the patient’s health coverage',
      connRoleLicenses: 'Confirms the doctor’s licence',
      connRoleEmr: 'Shares the visit with the national health record',
      connRoleRegional: 'Reads open appointment slots from the regional system',
      connRoleBilling: 'Prepares visits for billing',
      connWhatsappWhat: 'Patients book and sign in by message',
      connEmailWhat: 'Sends confirmations and reminders',
      connDeskRequests: 'Requests and approval',
      connDeskRequestsWhat: 'Staff approve or decline each appointment request in one queue',
      connDeskDirectory: 'Directory',
      connDeskDirectoryWhat: 'Centres, services and doctors in one searchable list',
      connDeskCenters: 'Several centres',
      connDeskCentersWhat: 'One installation for a hospital and its health posts',
      connDeskAgenda: 'Doctor’s agenda',
      connDeskAgendaWhat: 'Each doctor sees their day and their patients',
      connDeskWaitlist: 'Waiting list and reminders',
      connDeskWaitlistWhat: 'Offers freed slots and reminds patients before the visit',
      connDeskReports: 'Reports',
      connDeskReportsWhat: 'Cost recovery, statistics and a no-show ranking',
      connDeskAudit: 'Access log',
      connDeskAuditWhat: 'Records every read of clinical data by staff',
      connAiReferral: 'Referral reading',
      connAiReferralWhat: 'Reads the referral photo and proposes the service',
      connAiInterview: 'Pre-visit interview',
      connAiInterviewWhat: 'Asks follow-up questions and proposes an urgency that staff confirm',
      connAiSummary: 'Chart summary',
      connAiSummaryWhat: 'Summarises the health record before the visit',
      connAiLabs: 'Lab results',
      connAiLabsWhat: 'Explains each report to the patient in plain words',
      connAiDni: 'Sign-up from a DNI photo',
      connAiDniWhat: 'Fills in the registration from a photo of the document',

      flowTitle: 'For patients, hospitals and staff',
      flowIntro: 'Today patients wait on the phone for an appointment, desk staff retype referral orders, and doctors sometimes open the health record and find the visit missing. Human Rounds does this typing for them, and staff confirm each step.',
      pillarPatientTitle: 'For patients',
      pillarPatientFact1: 'Patients find a service by typing its first 3 letters, in any of 10 languages',
      pillarPatientFact2: 'Patients book on the website or on WhatsApp',
      pillarPatientFact3: 'One site lists over 100 services, over 80 doctors and 11 care sites',
      pillarHospitalTitle: 'For the hospital',
      pillarHospitalFact1: 'Every approved visit is written to the health record; when the record system is down, Human Rounds tries again later',
      pillarHospitalFact2: 'When a patient cancels, the slot is offered to people on the waiting list',
      pillarHospitalFact3: 'Reports show capacity, no-shows and cost recovery',
      pillarStaffTitle: 'For staff',
      pillarStaffFact1: 'The AI reads the referral order from a photo, and staff approve it with one click',
      pillarStaffFact2: 'Each doctor starts the day with a prepared list of patients',
      pillarStaffFact3: 'The system logs every time someone reads clinical data',
      voicesTitle: 'In their own words',
      voice1Role: 'Appointments desk, Hospital de Pinamar',
      voice2Role: 'Health secretariat, administration',
      voice3Role: 'Hospital IT and training',
      flowPatientTitle: 'Pre-visit interview',
      flowPatientText: 'The patient describes the problem in their own words; the AI asks follow-up questions and proposes an urgency for staff to confirm. Live, switched on doctor by doctor.',
      flowOpsTitle: 'One queue for the desk',
      flowOpsText: 'Requests arrive with the AI’s reading of the referral order, staff approve or reject them, and freed slots go to the waitlist. Live in Pinamar.',
      flowClinicianTitle: 'Today’s list for each doctor',
      flowClinicianText: 'Each doctor sees the day’s patients and their referral orders. Live in Pinamar. The AI summary on that list is a prototype.',
      flowRecordTitle: 'Each visit reaches the health record',
      flowRecordText: 'Approved appointments are written to the national health record and retried on their own while it is down. Live in Pinamar.',
      roadmapTitle: 'Roadmap',
      roadmapLiveTitle: 'Live',
      roadmapPrototypedTitle: 'Prototyped',
      roadmapPlannedTitle: 'Planned',
      kbLive1Title: 'Find a service by typing 3 letters', kbLive1Text: 'Search covers the hospital and 7 health centres and understands word endings',
      kbLive2Title: 'Book online in 2 clicks', kbLive2Text: 'Shows real free slots, the nearest first, and holds one while you decide',
      kbLive3Title: 'Referral orders read by AI', kbLive3Text: 'The AI also reads handwriting and proposes a decision that staff approve',
      kbLive4Title: 'Rejections carry the next step', kbLive4Text: 'The patient gets other free slots or a link to upload the order again',
      kbLive5Title: 'Patient accounts', kbLive5Text: 'Sign up with a photo of your DNI',
      kbLive6Title: 'Insurance lookup', kbLive6Text: 'The patient’s insurance is detected automatically from the national registry',
      kbLive7Title: 'Day-before reminders by email and WhatsApp', kbLive7Text: 'Reply YES or NO to confirm or cancel',
      kbLive8Title: 'Cancellation and waiting list', kbLive8Text: 'A freed slot is offered automatically to the next patient on the list',
      kbLive9Title: 'Booking chat', kbLive9Text: 'On the site and on WhatsApp',
      kbLive10Title: 'Staff panel', kbLive10Text: 'Request queue, today’s patients, doctor agendas, capacity and billing-recovery reports',
      kbLive11Title: 'Health-record handoff', kbLive11Text: 'Writes each visit to the national health record and tries again by itself when the record is down',
      kbLive12Title: 'Multi-site engine', kbLive12Text: 'Data packs, languages, installer wizard, pluggable per-country connectors',

      kbProto1Title: 'Scan-to-register', kbProto1Text: 'DNI + insurance credential scan fills the health-record registration',
      kbProto2Title: 'Voice intake', kbProto2Text: 'The patient dictates symptoms and answers follow-ups',
      kbProto3Title: 'Triage codes', kbProto3Text: 'Fixed rules for warning signs; the AI can raise the urgency but never lower it',
      kbProto4Title: 'SOAP summary and likely diagnoses', kbProto4Text: 'The dictated interview arrives structured: SOAP note, ranked differential, draft orders and prescriptions to review',
      kbProto5Title: 'Orders by checkbox', kbProto5Text: 'To the electronic system or the printer',

      kbPlanned2Title: 'Clinical-history summary', kbPlanned2Text: 'Reads today’s symptoms, finds the relevant parts of years of history and shows them as compact charts',
      kbPlanned3Title: 'More regional connectors', kbPlanned3Text: 'Identity, coverage and record systems beyond Argentina',

      blogBackLink: 'More stories',

      storiesTitle: 'How people use it',

      story1Title: 'A patient finds a cardiologist by typing three letters',
      story1Para1: 'A patient types 3 letters and sees which health centre has a cardiologist, and when.',

      story2Title: 'Doctors start the day with a prepared patient list',
      story2Para1: 'The doctor opens today’s list before the first patient arrives, with each referral order attached.',

      story3Title: 'The AI reads referral orders before the desk reviews them',
      story3Para1: 'Referral orders often arrive as photos of handwritten paper. The AI reads each one, and the desk approves or rejects it.',

      blogPost1Title: 'Three letters to a cardiologist',
      blogPost1Body:
        '<p>Grace needs to see a cardiologist, but she doesn’t know which health centre has one or when.</p>' +
        '<p>She types <strong>“car”</strong> into the search box, and after those three letters the results already show <em>Cardiology</em> at the hospital and at a health centre 10 minutes closer to her house.</p>' +
        '<p>She picks the <strong>nearest appointment</strong> and books it in two clicks, without calling anyone.</p>' +
        '<p><strong>Before the visit, Grace describes her symptoms by voice.</strong> She answers a few follow-up questions, and the system turns what she said into a summary the doctor can use.</p>' +
        '<p>A week before the appointment, an <strong>order for blood work arrives</strong>, so she has time to get the tests done before the visit.</p>' +
        '<p>She brings the results to the consultation, and the cardiologist reads them during the visit instead of in a second appointment two weeks later.</p>' +
        '<p>The tests and the specialist are the same as before. What changes is that the paperwork happens in the background while Grace gets on with her week.</p>' +
        '<p>In Human Rounds, the system handles the search, the booking, the orders and the reminders, so the staff can spend their time on the work that needs a person.</p>' +
        '<p><b>Where this stands.</b> Search and two-click booking are live at the Pinamar installation. The voice interview and the order sent ahead of the visit are prototypes.</p>',

      blogPost2Title: 'The doctor walks in prepared',
      blogPost2Body:
        '<p>Dr. Nguyen opens today’s list before the first patient arrives.</p>' +
        '<p>Each row shows the patient’s name, a <strong>triage colour</strong> and a one-line summary, so he doesn’t have to dig through a file before each visit.</p>' +
        '<p>A new patient comes in whom he hasn’t met before. Her intake is already on the screen, with <strong>her own words</strong> recorded when she booked. Below them are a <strong>SOAP summary</strong> that the system built from her account and a <strong>differential diagnosis</strong> ranked by likelihood.</p>' +
        '<p>At the bottom, the system suggests tests and medication, which stay proposals until he approves them.</p>' +
        '<p>He examines her and talks with her, and the software plays no part in that conversation or in his judgement of what matters.</p>' +
        '<p>When he is done, he <strong>ticks the orders</strong> he agrees with. Some go straight to the electronic record and others are printed for the patient to take with her, and he doesn’t retype any of the data.</p>' +
        '<p>The screen work was done before he walked in, and he doesn’t type anything while he talks with the patient.</p>' +
        '<p>In Human Rounds, the AI reads the record, organises it and suggests next steps, and the doctor makes every decision.</p>' +
        '<p><b>Where this stands.</b> Today’s list is live at the Pinamar installation. The triage colour, the SOAP summary, the differential and the orders by checkbox are prototypes.</p>',

      blogPost3Title: 'A queue that reads itself',
      blogPost3Body:
        '<p>Sonia starts her morning with a queue of appointment requests. Each one carries a referral order that the patient uploaded as a photo, and some of the orders are handwritten.</p>' +
        '<p><strong>The AI has already read every order</strong> overnight, handwritten ones included. It checks that the date is valid, that the doctor’s licence is current and that the name on the order matches the patient’s account.</p>' +
        '<p>For each request, the AI proposes to <strong>accept or reject</strong> it and gives the reason, so Sonia reviews the proposals instead of the photos.</p>' +
        '<p>She <strong>rejects two</strong> requests, one because the order has expired and one because the name doesn’t match, and she <strong>approves the rest</strong>.</p>' +
        '<p>Each rejected patient gets a notification with <strong>the next step attached</strong>: a link to upload a corrected order, or the right service with its next free slots.</p>' +
        '<p>The approved patients get a reminder the day before their visit and <strong>answer YES or NO</strong>. A NO frees the slot, and it is <strong>offered to the next patient on the waitlist</strong>.</p>' +
        '<p>Sonia still makes the final call on every request, and she spends her morning on those decisions instead of deciphering handwriting and checking licence numbers.</p>' +
        '<p><b>Where this stands.</b> All of this is live at the Pinamar installation.</p>',

      updatesTitle: 'Latest updates',
      update1Text: '<b><a href="/docs/pre-consult-interview">QR pre-consult interview</a>, prototype.</b> Scan the code at the consulting-room door and the AI interview starts on the patient’s own phone, ready for the doctor before the encounter.',
      update2Text: '<b><a href="/docs/scan-to-register">Scan-to-register</a>, prototype.</b> A document camera reads an ID and insurance credential, fills the health record, and learns unfamiliar QR formats for the next patient.',
      update3Text: '<b><a href="/docs/health-record-handoff">Health-record handoff during outages</a>.</b> When the clinical record is offline, registrations wait in a local queue and are sent automatically once it is back.',
      update6Text: '<b>Identity claims.</b> Signing up with an ID number that already has an account opens a claim the front desk confirms or rejects, and an unverified account sees no clinical data (appointments, calendar, lab results) until it is confirmed.',
      update4Text: '<b>Clinical summary concept.</b> A new section on this page compares a typical AI clinical note, which is mostly text, with our design for a clearer summary with icons, flags and combined trend charts. It is a concept with fictional data and is not in the product yet.',

      invitationsTitle: 'Who this is for',
      inviteOrgRole: 'Hospitals, clinics and health centres',
      inviteOrgText: 'Human Rounds takes over booking, the review of referral orders and the entry of visits into the health record. It runs on your own server, so your data stays with you.',
      inviteOrgFact2: 'The first installation runs at Hospital de Pinamar in Argentina.',
      inviteDevRole: 'Developers',
      inviteDevText: 'Identity, coverage and health-record connectors are separate modules, so you can add your region’s systems with a pull request.',
      inviteDevFact2: 'The application code is published module by module after a privacy and security review.',
      inviteFundRole: 'Donors and grant organisations',
      inviteFundText: 'Grants pay for making the system more reliable, for independent clinical validation and for the next pilots. Each clinic pays only for its own server, so the same grant reaches more clinics.',
      inviteContact: 'Contact',
      contactTitle: 'Contact us',
      contactText: 'Tell us which manual work delays care in your hospital or clinic. To discuss an installation, a pilot or funding, write to the project lead on WhatsApp or by email. Please report bugs and code questions on GitHub.',
      inviteGithub: 'GitHub'
    },
    es: {
      navHow: 'Cómo funciona',
      navRoadmap: 'Hoja de ruta',
      navDocs: 'Docs',
      navGithub: 'GitHub',
      navDemo: 'Demo en vivo',
      navContact: 'Contacto',
      language: 'English',

      heroTitle: 'Turnos y papeleo, a cargo de la IA',
      heroLead: 'En hospitales, clínicas y centros de salud, Human Rounds da turnos, lee las <a href="/docs/referral-orders">órdenes de derivación</a> y carga cada consulta en la <a href="/docs/health-record-handoff">historia clínica</a>, así el equipo ya no lo tipea a mano. El equipo revisa y confirma cada paso. Hoy lo usa el Hospital de Pinamar, en Argentina. No tiene costo de licencia.',
      heroLinkDemo: 'Demo en vivo',
      heroLinkOpenSource: 'GitHub',
      heroLinkDocs: 'Docs',
      heroSlide1Caption: 'El paciente encuentra un servicio escribiendo las primeras letras del nombre y ve cuándo hay un turno libre.',
      heroSlide2Caption: 'Antes de la consulta, el paciente cuenta qué le pasa con sus palabras y responde unas preguntas simples para el médico.',
      heroSlide3Caption: 'El paciente responde una pregunta simple por vez y el sitio le sugiere qué turno sacar.',
      carouselPrev: 'Imagen anterior',
      carouselNext: 'Imagen siguiente',
      heroSlide1Label: 'Tres letras en el buscador encuentran el consultorio de endocrinología y su próximo turno',
      heroSlide2Label: 'Un paciente escribe que le duele el pecho y elige el tipo de dolor entre tres tarjetas con dibujos',
      heroSlide3Label: 'Una paciente indica que ya lleva un tiempo de embarazo y reserva su control prenatal',
      heroS1T1: 'end',
      heroS1T2: 'Endocrinología',
      heroS1T3: 'Próximo turno: mañana, 15:00',
      heroS2T1: 'Me duele el pecho',
      heroS2T2: 'Opresión',
      heroS2T3: 'Ardor',
      heroS2T4: 'Al caminar',
      heroS3T1: '¿Qué pasó?',
      heroS3T2: 'Recién me enteré',
      heroS3T3: 'Ya llevo un tiempo',
      heroS3T4: 'Reservar control prenatal',

      connTitle: 'Funciona con los sistemas de salud de tu país',
      connTabsLabel: 'Conectores, mostrador y médico, IA',
      connTabConnectors: 'Conectores',
      connTabDesk: 'Mostrador y médico',
      connTabAi: 'IA',
      connCountry: 'País',
      connCountryOther: 'Otro país',
      connColName: 'Nombre',
      connColWhat: 'Qué hace',
      connColStatus: 'Estado',
      connStatusLive: 'En uso',
      connStatusProgress: 'Prototipado',
      connStatusPlanned: 'Planificado',
      connRoleIdentity: 'Verifica quién es el paciente',
      connRoleCoverage: 'Consulta la cobertura de salud del paciente',
      connRoleLicenses: 'Confirma la matrícula del médico',
      connRoleEmr: 'Comparte la consulta con la historia clínica nacional',
      connRoleRegional: 'Lee los turnos libres del sistema regional',
      connRoleBilling: 'Prepara las consultas para facturar',
      connWhatsappWhat: 'Los pacientes sacan turno e ingresan por mensaje',
      connEmailWhat: 'Envía confirmaciones y recordatorios',
      connDeskRequests: 'Solicitudes y aprobación',
      connDeskRequestsWhat: 'El personal aprueba o rechaza cada solicitud de turno en una sola cola',
      connDeskDirectory: 'Directorio',
      connDeskDirectoryWhat: 'Centros, servicios y médicos en una sola lista con buscador',
      connDeskCenters: 'Varios centros',
      connDeskCentersWhat: 'Una instalación para un hospital y sus centros de salud',
      connDeskAgenda: 'Agenda del médico',
      connDeskAgendaWhat: 'Cada médico ve su día y a sus pacientes',
      connDeskWaitlist: 'Lista de espera y recordatorios',
      connDeskWaitlistWhat: 'Ofrece los turnos liberados y avisa al paciente antes de la consulta',
      connDeskReports: 'Reportes',
      connDeskReportsWhat: 'Recupero de costos, estadística y ranking de ausentes',
      connDeskAudit: 'Registro de accesos',
      connDeskAuditWhat: 'Anota cada lectura de datos clínicos que hace el personal',
      connAiReferral: 'Lectura de órdenes',
      connAiReferralWhat: 'Lee la foto de la orden y propone el servicio',
      connAiInterview: 'Entrevista previa',
      connAiInterviewWhat: 'Hace preguntas de seguimiento y propone una urgencia que el personal confirma',
      connAiSummary: 'Resumen de la historia',
      connAiSummaryWhat: 'Resume la historia clínica antes de la consulta',
      connAiLabs: 'Resultados de laboratorio',
      connAiLabsWhat: 'Explica cada informe al paciente en palabras simples',
      connAiDni: 'Registro con foto del DNI',
      connAiDniWhat: 'Completa el registro a partir de la foto del documento',

      flowTitle: 'Para pacientes, hospitales y equipos',
      flowIntro: 'Hoy los pacientes esperan al teléfono para conseguir un turno, el mostrador vuelve a tipear las órdenes y a veces el médico abre la historia clínica y la consulta no está. Human Rounds hace esa carga y el equipo confirma cada paso.',
      pillarPatientTitle: 'Para los pacientes',
      pillarPatientFact1: 'El paciente encuentra un servicio escribiendo sus primeras 3 letras, en cualquiera de 10 idiomas',
      pillarPatientFact2: 'El paciente saca turno por el sitio o por WhatsApp',
      pillarPatientFact3: 'Un solo sitio reúne más de 100 servicios, más de 80 médicos y 11 sedes de atención',
      pillarHospitalTitle: 'Para el hospital',
      pillarHospitalFact1: 'Cada turno aprobado se escribe en la historia clínica; si el sistema está caído, Human Rounds lo vuelve a intentar más tarde',
      pillarHospitalFact2: 'Cuando un paciente cancela, el turno se ofrece a quienes están en la lista de espera',
      pillarHospitalFact3: 'Los reportes muestran capacidad, ausencias y recupero de costos',
      pillarStaffTitle: 'Para el equipo',
      pillarStaffFact1: 'La IA lee la orden de derivación desde una foto y el equipo la aprueba con un clic',
      pillarStaffFact2: 'Cada médico empieza el día con la lista de pacientes ya preparada',
      pillarStaffFact3: 'El sistema registra cada vez que alguien lee datos clínicos',
      voicesTitle: 'Con sus propias palabras',
      voice1Role: 'Mostrador de turnos, Hospital de Pinamar',
      voice2Role: 'Secretaría de Salud, administración',
      voice3Role: 'Informática y capacitación del hospital',
      flowPatientTitle: 'Entrevista antes de la consulta',
      flowPatientText: 'El paciente cuenta el problema con sus palabras; la IA repregunta y propone una urgencia que el equipo confirma. Funciona y se activa médico por médico.',
      flowOpsTitle: 'Una sola cola para la ventanilla',
      flowOpsText: 'Los pedidos llegan con la lectura de la orden hecha por la IA, el equipo los aprueba o rechaza, y los turnos liberados pasan a la lista de espera. Funciona en Pinamar.',
      flowClinicianTitle: 'La lista del día de cada médico',
      flowClinicianText: 'Cada médico ve los pacientes del día y sus órdenes. Funciona en Pinamar. El resumen con IA en esa lista es un prototipo.',
      flowRecordTitle: 'Cada turno llega a la historia clínica',
      flowRecordText: 'Los turnos aprobados se escriben en la historia clínica nacional y se reintentan solos mientras está caída. Funciona en Pinamar.',
      roadmapTitle: 'Hoja de ruta',
      roadmapLiveTitle: 'En uso',
      roadmapPrototypedTitle: 'Prototipado',
      roadmapPlannedTitle: 'Planificado',
      kbLive1Title: 'Encontrá un servicio escribiendo 3 letras', kbLive1Text: 'La búsqueda abarca el hospital y los 7 centros de salud y entiende las terminaciones de las palabras',
      kbLive2Title: 'Sacá un turno online en 2 clics', kbLive2Text: 'Muestra turnos libres reales, el más cercano primero, y reserva uno mientras decidís',
      kbLive3Title: 'Órdenes de derivación leídas por IA', kbLive3Text: 'La IA también lee letra manuscrita y propone una decisión que aprueba el equipo',
      kbLive4Title: 'Los rechazos incluyen el próximo paso', kbLive4Text: 'El paciente recibe otros turnos libres o un link para volver a subir la orden',
      kbLive5Title: 'Cuentas de paciente', kbLive5Text: 'Alta con una foto del DNI',
      kbLive6Title: 'Verificación de cobertura (PUCO)', kbLive6Text: 'La obra social del paciente se detecta automáticamente desde el padrón nacional',
      kbLive7Title: 'Recordatorios el día anterior por email y WhatsApp', kbLive7Text: 'Respondé SÍ o NO para confirmar o cancelar',
      kbLive8Title: 'Cancelación y lista de espera', kbLive8Text: 'Un turno liberado se ofrece automáticamente al próximo paciente de la lista',
      kbLive9Title: 'Chat para sacar turno', kbLive9Text: 'En el sitio y por WhatsApp',
      kbLive10Title: 'Panel de personal', kbLive10Text: 'Cola de solicitudes, pacientes del día, agendas médicas, reportes de capacidad y recupero',
      kbLive11Title: 'Envío a la historia clínica', kbLive11Text: 'Escribe cada consulta en la HSI y lo vuelve a intentar solo cuando la historia clínica está caída',
      kbLive12Title: 'Motor multi-sede', kbLive12Text: 'Paquetes de datos, idiomas, asistente de instalación, conectores enchufables por país',

      kbProto1Title: 'Alta por escaneo', kbProto1Text: 'El escaneo del DNI y la credencial de la obra social completa el registro en la historia clínica',
      kbProto2Title: 'Admisión por voz', kbProto2Text: 'El paciente dicta los síntomas y responde preguntas de seguimiento',
      kbProto3Title: 'Códigos de triage', kbProto3Text: 'Reglas fijas para los signos de alarma; la IA puede subir la urgencia pero nunca bajarla',
      kbProto4Title: 'Resumen SOAP y diagnósticos probables', kbProto4Text: 'La entrevista dictada llega estructurada: nota SOAP, diferenciales ordenados por probabilidad y borradores de órdenes y recetas para revisar',
      kbProto5Title: 'Órdenes con un tilde', kbProto5Text: 'Al sistema electrónico o a la impresora',

      kbPlanned2Title: 'Resumen de historia clínica', kbPlanned2Text: 'Lee los síntomas de hoy, encuentra lo relevante en años de historia clínica y lo muestra en gráficos compactos',
      kbPlanned3Title: 'Más conectores regionales', kbPlanned3Text: 'Sistemas de identidad, cobertura e historia clínica más allá de Argentina',

      blogBackLink: 'Más historias',

      storiesTitle: 'Cómo lo usa la gente',

      story1Title: 'Un paciente encuentra un cardiólogo escribiendo tres letras',
      story1Para1: 'El paciente escribe 3 letras y ve en qué centro de salud hay un cardiólogo, y cuándo.',

      story2Title: 'El médico empieza el día con la lista de pacientes preparada',
      story2Para1: 'El médico abre la lista del día antes de que llegue el primer paciente, con cada orden de derivación adjunta.',

      story3Title: 'La IA lee las órdenes antes de que las revise el mostrador',
      story3Para1: 'Las órdenes suelen llegar como fotos de papeles escritos a mano. La IA lee cada una y el mostrador la aprueba o la rechaza.',

      blogPost1Title: 'Tres letras hasta un cardiólogo',
      blogPost1Body:
        '<p>Grace necesita ver a un cardiólogo, pero no sabe en qué centro de salud atienden ni cuándo.</p>' +
        '<p>Escribe <strong>“car”</strong> en el buscador, y con esas tres letras los resultados ya muestran <em>Cardiología</em> en el hospital y en un centro de salud que le queda 10 minutos más cerca de su casa.</p>' +
        '<p>Elige el <strong>turno más cercano</strong> y lo reserva en dos clics, sin llamar a nadie.</p>' +
        '<p><strong>Antes de la consulta, Grace cuenta sus síntomas por voz.</strong> Responde algunas preguntas de seguimiento, y el sistema convierte lo que contó en un resumen que el médico puede usar.</p>' +
        '<p>Una semana antes del turno llega una <strong>orden para análisis de sangre</strong>, así que tiene tiempo de hacérselos antes de la consulta.</p>' +
        '<p>Lleva los resultados a la consulta, y el cardiólogo los lee en ese momento en lugar de esperar a un segundo turno dos semanas después.</p>' +
        '<p>Los estudios y el especialista son los mismos de siempre. Lo que cambia es que el trámite se hace en segundo plano mientras Grace sigue con su semana.</p>' +
        '<p>En Human Rounds, el sistema se ocupa de la búsqueda, el turno, las órdenes y los recordatorios, y el personal dedica su tiempo al trabajo que necesita una persona.</p>' +
        '<p><b>Dónde está esto.</b> La búsqueda y el turno en dos clics funcionan en la instalación de Pinamar. La entrevista por voz y la orden enviada antes de la consulta son prototipos.</p>',

      blogPost2Title: 'El médico entra preparado',
      blogPost2Body:
        '<p>El Dr. Nguyen abre la lista del día antes de que llegue el primer paciente.</p>' +
        '<p>Cada fila muestra el nombre del paciente, un <strong>color de triage</strong> y un resumen de una línea, así que no tiene que revisar una carpeta antes de cada consulta.</p>' +
        '<p>Entra una paciente nueva a la que no conoce. Su admisión ya está en la pantalla, con <strong>sus propias palabras</strong> registradas cuando sacó el turno. Debajo hay un <strong>resumen SOAP</strong> que el sistema armó a partir de su relato y un <strong>diagnóstico diferencial</strong> ordenado por probabilidad.</p>' +
        '<p>Al final, el sistema sugiere estudios y medicación, que siguen siendo propuestas hasta que él las aprueba.</p>' +
        '<p>La examina y habla con ella, y el software no participa en esa conversación ni en su criterio sobre qué importa.</p>' +
        '<p>Cuando termina, <strong>tilda las órdenes</strong> con las que está de acuerdo. Algunas van directo a la historia clínica electrónica y otras se imprimen para que la paciente se las lleve, y no vuelve a tipear ninguno de los datos.</p>' +
        '<p>El trabajo de pantalla se hizo antes de que entrara, y no tipea nada mientras habla con la paciente.</p>' +
        '<p>En Human Rounds, la IA lee la historia clínica, la ordena y sugiere los próximos pasos, y el médico toma cada decisión.</p>' +
        '<p><b>Dónde está esto.</b> La lista del día funciona en la instalación de Pinamar. El color de triage, el resumen SOAP, el diferencial y las órdenes con un tilde son prototipos.</p>',

      blogPost3Title: 'Una cola que se lee sola',
      blogPost3Body:
        '<p>Sonia empieza la mañana con una cola de solicitudes de turno. Cada una trae una orden médica que el paciente subió como foto, y algunas órdenes son manuscritas.</p>' +
        '<p><strong>La IA ya leyó cada orden</strong> durante la noche, también las manuscritas. Revisa que la fecha sea válida, que la matrícula del médico esté vigente y que el nombre de la orden coincida con la cuenta del paciente.</p>' +
        '<p>Para cada solicitud, la IA propone <strong>aceptarla o rechazarla</strong> y da el motivo, así que Sonia revisa las propuestas en lugar de las fotos.</p>' +
        '<p><strong>Rechaza dos</strong> solicitudes, una porque la orden está vencida y otra porque el nombre no coincide, y <strong>aprueba el resto</strong>.</p>' +
        '<p>Cada paciente rechazado recibe una notificación con <strong>el próximo paso incluido</strong>: un link para subir la orden corregida, o el servicio correcto con sus próximos turnos disponibles.</p>' +
        '<p>Los pacientes aprobados reciben un recordatorio el día anterior a la consulta y <strong>responden SÍ o NO</strong>. Un NO libera el turno, que <strong>se le ofrece al siguiente de la lista de espera</strong>.</p>' +
        '<p>La decisión final de cada solicitud sigue siendo de Sonia, y ella dedica la mañana a esas decisiones en lugar de descifrar letra manuscrita y verificar matrículas.</p>' +
        '<p><b>Dónde está esto.</b> Todo esto funciona en la instalación de Pinamar.</p>',

      updatesTitle: 'Últimas novedades',
      update1Text: '<b><a href="/docs/pre-consult-interview">Entrevista previa por QR</a>, prototipo.</b> Escaneá el código en la puerta del consultorio y la entrevista con IA empieza en el celular del paciente, lista para el médico antes de la consulta.',
      update2Text: '<b><a href="/docs/scan-to-register">Alta por escaneo</a>, prototipo.</b> Una cámara lee el DNI y la credencial de cobertura, completa HSI y aprende formatos de QR desconocidos para el próximo paciente.',
      update3Text: '<b><a href="/docs/health-record-handoff">Envío a la historia clínica durante caídas</a>.</b> Cuando la historia clínica no responde, las altas esperan en una cola local y se envían solas cuando vuelve.',
      update6Text: '<b>Reclamos de identidad.</b> Registrarse con un DNI que ya tiene cuenta abre un reclamo que la mesa de entradas confirma o rechaza, y una cuenta sin verificar no ve datos clínicos (turnos, calendario, laboratorio) hasta que se confirme.',
      update4Text: '<b>Concepto de resumen clínico.</b> Una nueva sección de esta página compara una nota clínica típica de IA, que es casi todo texto, con nuestro diseño de un resumen más claro con íconos, alertas y gráficos de tendencia combinados. Es un concepto con datos ficticios y todavía no está en el producto.',

      invitationsTitle: 'Para quién es',
      inviteOrgRole: 'Hospitales, clínicas y centros de salud',
      inviteOrgText: 'Human Rounds se ocupa de los turnos, la revisión de las órdenes de derivación y la carga de las consultas en la historia clínica. Corre en tu propio servidor, así que los datos quedan con vos.',
      inviteOrgFact2: 'La primera instalación funciona en el Hospital de Pinamar, en Argentina.',
      inviteDevRole: 'Desarrolladores',
      inviteDevText: 'Los conectores de identidad, cobertura e historia clínica son módulos separados, así que podés sumar los sistemas de tu región con un pull request.',
      inviteDevFact2: 'El código de la aplicación se publica módulo por módulo, después de una revisión de privacidad y seguridad.',
      inviteFundRole: 'Donantes y organizaciones de subsidios',
      inviteFundText: 'Los subsidios pagan que el sistema sea más confiable, la validación clínica independiente y los próximos pilotos. Cada centro paga sólo su servidor, así el mismo subsidio llega a más centros.',
      inviteContact: 'Contacto',
      contactTitle: 'Escribinos',
      contactText: 'Contanos qué trabajo manual demora la atención en tu hospital o clínica. Para hablar de una instalación, un piloto o financiamiento, escribile al responsable del proyecto por WhatsApp o por email. Los errores y las preguntas sobre el código, por favor, en GitHub.',
      inviteGithub: 'GitHub'
    }
  };

  /* Product screenshots exist in English and Spanish. The English file is the
     default src (every language but Spanish); an <img data-src-es> swaps to
     the Spanish mockup while the page reads in Spanish. */
  function syncLocalizedShots(lang) {
    var imgs = document.querySelectorAll('img[data-src-es]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (!img.hasAttribute('data-src-default')) img.setAttribute('data-src-default', img.getAttribute('src'));
      var want = lang === 'es' ? img.getAttribute('data-src-es') : img.getAttribute('data-src-default');
      if (img.getAttribute('src') !== want) img.setAttribute('src', want);
    }
  }

  function initialLanguage() {
    // Check path /<code> for any of the 10 codes
    var pathMatch = window.location.pathname.match(/^\/([a-z]{2})(?:\/|$)/);
    if (pathMatch) {
      var code = pathMatch[1];
      if (LANGS.some(function(l) { return l[0] === code; })) {
        return code;
      }
    }

    // Check ?lang=<code>
    var params = new URLSearchParams(window.location.search);
    var langParam = params.get('lang');
    if (langParam && LANGS.some(function(l) { return l[0] === langParam; })) {
      return langParam;
    }

    // Check localStorage
    var stored = localStorage.getItem('human-rounds-language');
    if (stored && LANGS.some(function(l) { return l[0] === stored; })) {
      return stored;
    }

    // Browser language detection: check navigator.languages for primary subtag match
    if (navigator.languages) {
      for (var i = 0; i < navigator.languages.length; i++) {
        var browserlang = navigator.languages[i].toLowerCase().split('-')[0];
        if (LANGS.some(function(l) { return l[0] === browserlang; })) {
          return browserlang;
        }
      }
    }

    return 'en'; // fallback
  }

  // Blog post dates are written once as ISO in datetime=, shown in the reader's language.
  function syncPostDates(lang) {
    var dates = document.querySelectorAll('time[data-post-date]');
    for (var i = 0; i < dates.length; i++) {
      var iso = dates[i].getAttribute('datetime');
      try {
        dates[i].textContent = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
          .format(new Date(iso + 'T12:00:00Z'));
      } catch {}
    }
  }

  function setLanguage(lang) {
    // Merge translations from HR_COPY if available
    if (window.HR_COPY && window.HR_COPY[lang] && window.HR_COPY[lang].landing) {
      copy[lang] = HR_COPY[lang].landing;
    }
    if (!copy[lang]) lang = 'en';
    if (!copy[lang]) lang = 'en';
    document.documentElement.lang = lang;
    document.body.setAttribute('data-language', lang);
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (copy[lang][key] == null) continue;
      if (nodes[i].hasAttribute('data-i18n-html')) nodes[i].innerHTML = copy[lang][key];
      else nodes[i].textContent = copy[lang][key];
    }
    var labelled = document.querySelectorAll('[data-i18n-aria-label]');
    for (var j = 0; j < labelled.length; j++) {
      var label = copy[lang][labelled[j].getAttribute('data-i18n-aria-label')];
      if (label != null) labelled[j].setAttribute('aria-label', label);
    }
    var alt = document.querySelector('[data-i18n-alt]');
    if (alt) alt.alt = copy[lang][alt.getAttribute('data-i18n-alt')];
    var toggle = document.querySelector('[data-language-toggle]');
    if (toggle) {
      toggle.textContent = copy[lang].language;
      toggle.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    }
    try { localStorage.setItem('human-rounds-language', lang); } catch {}
    syncDemoLinks(lang);
    syncLocalizedShots(lang);
    syncPostDates(lang);
    fitSlideText();
    window.dispatchEvent(new CustomEvent('human-rounds:language', { detail: { lang: lang } }));
  }

  /* The demo (demo.humanrounds.org) opens in the language the visitor is
     reading here: every demo link carries `?lang=`, which the demo turns
     into its own language cookie. Rewritten on every switch. */
  function syncDemoLinks(lang) {
    var links = document.querySelectorAll('a[href^="https://demo.humanrounds.org"]');
    for (var i = 0; i < links.length; i++) {
      var url = new URL(links[i].getAttribute('href'));
      url.searchParams.set('lang', lang);
      links[i].setAttribute('href', url.toString());
    }
  }

  /* Words inside the hero drawings. Each <text> carries the room the drawing
     left for it (data-max, in drawing units) and its drawn size (data-fs). A
     translation longer than the room is set smaller until it fits; a shorter
     one keeps the drawn size. Runs again once the web font has arrived,
     because the fallback font measures differently. */
  function fitSlideText() {
    var texts = document.querySelectorAll('.hero-slide text[data-max]');
    for (var i = 0; i < texts.length; i++) {
      var node = texts[i];
      if (typeof node.getComputedTextLength !== 'function') return;
      var drawn = parseFloat(node.getAttribute('data-fs'));
      var room = parseFloat(node.getAttribute('data-max'));
      node.setAttribute('font-size', drawn);
      var width = node.getComputedTextLength();
      if (width > room) node.setAttribute('font-size', Math.floor(drawn * room / width * 10) / 10);
      if (node.getAttribute('data-i18n') === 'heroS1T1') placeCaret(node);
    }
  }
  /* The search caret of slide 1 stands right after the typed word, whatever
     its length in the visitor's language. */
  function placeCaret(node) {
    var caret = document.getElementById('s1-cursor');
    if (!caret || typeof caret.getBBox !== 'function') return;
    caret.removeAttribute('transform');
    var end = parseFloat(node.getAttribute('x')) + node.getComputedTextLength();
    caret.setAttribute('transform', 'translate(' + Math.round(end + 21 - caret.getBBox().x) + ' 0)');
  }
  /* A language with its own script (Cyrillic) pulls another font file after
     the first fit, and its letters are wider than the fallback's: fit again
     every time a font finishes loading. */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSlideText);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitSlideText);

  function init() {
    var lang = initialLanguage();
    setLanguage(lang);
    var toggle = document.querySelector('[data-language-toggle]');
    if (toggle) toggle.addEventListener('click', function () {
      setLanguage(document.documentElement.lang === 'en' ? 'es' : 'en');
    });
    var langSelect = document.querySelector('[data-language-select]');
    if (langSelect) {
      langSelect.value = lang;
      langSelect.addEventListener('change', function () { setLanguage(langSelect.value); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();


  // Export for use in other scripts
  window.HumanRoundsI18n = {
    LANGS: LANGS,
    current: function() {
      return document.documentElement.lang || 'en';
    },
    set: function(lang) {
      setLanguage(lang);
    },
    // Text for a copy key in the current language, English when the key is missing.
    t: function(key) {
      var current = copy[document.documentElement.lang] || copy.en;
      return current[key] != null ? current[key] : copy.en[key];
    },
    decorateDemoLinks: function(root) {
      var currentLang = document.documentElement.lang || 'en';
      var links = (root || document).querySelectorAll('a[href^="https://demo.humanrounds.org"]');
      for (var i = 0; i < links.length; i++) {
        var href = links[i].href;
        var url = new URL(href);
        url.searchParams.set('lang', currentLang);
        links[i].href = url.toString();
      }
    }
  };})();
