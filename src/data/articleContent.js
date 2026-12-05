// Sources checked on 5 December 2026. Local guides are examples, not nationwide guarantees.
export const articleSources = {
  beijing: {title: 'Beijing municipal government: Medical Guide for Foreigners', url: 'https://english.beijing.gov.cn/quickguideservices/medicalguide/?v=jt', scope: 'Beijing service guide'},
  shanghai: {title: 'Shanghai municipal government: Public vs private hospitals', url: 'https://english.shanghai.gov.cn/en-ServiceGuide/20250819/582682e5d2c6473cb88ecad51a48dab4.html', scope: 'Shanghai service guide'},
  visit: {title: 'Shanghai municipal government: How to see a doctor at a local hospital', url: 'https://english.shanghai.gov.cn/en-Individuals-Healthcare-Medicalservices/20260805/d57788398d424f318a5d18610ee035db.html', scope: 'Shanghai registration and visit process'},
  innovation: {title: 'Shanghai: Implementation Opinions on International Medical Innovation and Development', url: 'https://english.shanghai.gov.cn/en-Bulletin/20250530/3217070bfa514ba1b1b9dfb206680ccb.html', scope: 'Shanghai policy; not a nationwide entitlement'},
  institutions: {title: 'Regulations on the Administration of Medical Institutions (2022 revision)', url: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202308/t20230810_3219669.html', scope: 'National regulation, official republication in Chinese'},
  payment: {title: 'State Council portal: Payment service guide for overseas visitors', url: 'https://english.www.gov.cn/news/202404/11/content_WS6617c858c6d0868f4e8e5f4d.html', scope: 'National payment guidance; provider acceptance varies'},
  cards: {title: 'Shanghai municipal government: Payment methods for foreigners', url: 'https://english.shanghai.gov.cn/en-PaymentMethods/20240313/6f4e58272f1a4cea9aec59c518915bdf.html', scope: 'Payment channels and practical card acceptance'},
  pumch: {title: 'Peking Union Medical College Hospital IMS: Commercial insurance questions', url: 'https://ims.pumch.cn/business/3.html', scope: 'This hospital and service line only; Chinese'},
  zhongnan: {title: 'Zhongnan Hospital of Wuhan University: International outpatient process', url: 'https://www.znhospital.cn/zhylk/clinical_trials/detail/13781.html', scope: 'This hospital only; Chinese'},
  social: {title: 'Interim Measures for Social Insurance Participation by Foreigners Employed in China (2024 revision)', url: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202509/t20250908_4194428.html', scope: 'National employment-related social insurance rule; Chinese'},
  privacy: {title: 'Personal Information Protection Law, Articles 6, 13 and 28–30', url: 'https://www.miit.gov.cn/zwgk/zcwj/flfg/art/2022/art_04a0f1fb5df244e39688fd5372623a8d.html', scope: 'National law; Chinese'},
  records: {title: 'Medical Records Management Provisions (2013): official republication', url: 'https://www.fxtp.gov.cn/content/2023/797639.html', scope: 'National medical-records rules; Chinese'},
  online: {title: 'NHC and NATCM: Internet Diagnosis and Treatment Management Measures (Trial)', url: 'https://www.fujian.gov.cn/zcwjk/swjw/202104/t20210402_5561951.htm', scope: 'National rules, official republication; Chinese'}
};
const cite = (key, text) => '<a href="' + articleSources[key].url + '">' + text + '</a>';
const related = (slug, text) => '<a href="/blog/' + slug + '/">' + text + '</a>';
export const articleContent = {
'foreigners-public-hospitals-china': {
 sources: ['shanghai','visit','beijing','payment','social'],
 content: `
<p><strong>Yes. Foreign nationals can seek care at public hospitals in mainland China.</strong> Shanghai's official guide explicitly describes public-hospital access for expatriates. Registration, appointment availability, language assistance and payment arrangements still depend on the hospital. A passport does not automatically create insurance coverage or secure a specialist appointment. ${cite('shanghai','See the Shanghai public-hospital guide.')} </p>
<h2>What identification should you bring?</h2>
<p>Bring your original valid passport, the appointment confirmation, and any existing hospital patient card. Shanghai's visit guide describes passport registration and a hospital card for first visits. Ask the hospital how to create or verify your patient record before travelling; a digital booking account may still require an in-person identity check. Use the same name and document number throughout. ${cite('visit','Official registration guidance.')} </p>
<h2>Ordinary outpatient care or an international department?</h2>
<p>Check which service line you are booking. Ordinary outpatient clinics and international or VIP departments can have different registration channels, fees and language arrangements within the same hospital. Do not assume an English website means every clinician, test area or pharmacy offers English service. Ask about the specific appointment, including interpreter availability and charges.</p>
<h2>A practical first-visit sequence</h2>
<ol><li><strong>Confirm the location:</strong> obtain the exact campus, building and clinic name in Chinese as well as English.</li><li><strong>Verify registration:</strong> ask whether your passport can be entered online or requires a service-desk visit.</li><li><strong>Check in as instructed:</strong> a reserved slot may require separate registration, payment or arrival confirmation.</li><li><strong>Explain your concern:</strong> bring a short symptom timeline, current medicines, allergies and relevant existing reports. Clinical staff decide assessment and treatment.</li><li><strong>Plan the next step:</strong> ask where to pay, collect prescribed medicines and retrieve reports, and whether another appointment is needed to discuss results.</li></ol>
<p>This is a preparation checklist, not a universal hospital workflow. Check the hospital's instructions for your visit.</p>
<h2>Payment and insurance are separate questions</h2>
<p>National payment guidance describes bank cards, mobile payments and RMB cash, but this does not mean every hospital counter accepts every foreign card. Confirm a usable method and a backup. ${cite('payment','Official payment guidance.')} Foreign employees' social-insurance obligations are governed by employment-related rules; tourist status alone is not enrolment in basic medical insurance. Ask your employer and local administrator about your circumstances. ${cite('social','Employment-related social insurance rules.')} </p>
<h2>Common questions</h2>
<h3>Can I book without a Chinese identity card?</h3><p>Some official services support foreign documents. The available route depends on the city and hospital. Use our ${related('book-hospital-appointment-china-foreigner','hospital appointment guide')} to prepare questions for the registration team.</p>
<h3>Should I wait for a routine appointment in an emergency?</h3><p>No. Seek local emergency medical help. Beijing's official guide identifies 120 as the mainland emergency medical number; language support depends on location. FlorishMed's contact form is not an emergency service. ${cite('beijing','Official emergency and service guidance.')} </p>
`
},
'public-vs-private-hospitals-china': {
 sources: ['institutions','shanghai','innovation','cards'],
 content: `
<p><strong>Compare the actual facility and service you need, rather than choosing solely by public or private ownership.</strong> Ownership, specialist capability, language support, appointment process and insurance arrangements are different questions. An international department can be part of a public hospital; it is not a third ownership category.</p>
<h2>Start with the institution's registered scope</h2>
<p>The national Regulations on the Administration of Medical Institutions set registration or applicable filing requirements and require care to remain within approved clinical subjects. Check the hospital's official identity and relevant department. A premium setting or an English brand name does not itself establish specialist capability. ${cite('institutions','National medical-institution regulation, 2022 revision.')} </p>
<h2>How the service models may differ</h2>
<div class="article-table"><table><thead><tr><th>Option</th><th>What to investigate</th><th>What not to assume</th></tr></thead><tbody>
<tr><td>Public hospital, ordinary outpatient clinic</td><td>Relevant specialty, registration route, expected queues, language arrangements and fees</td><td>That every department provides English support or that all appointments are available to walk-ins</td></tr>
<tr><td>Private hospital or clinic</td><td>Licensed scope, staff, diagnostics, inpatient facilities and transfer arrangements</td><td>That every clinic has a full emergency department, intensive care or every specialty</td></tr>
<tr><td>International or VIP department</td><td>Its parent hospital, appointment channel, service package and insurance network</td><td>That premium service guarantees a better clinical outcome or insurance payment</td></tr>
</tbody></table></div>
<p>Shanghai's official comparison describes different public and private service models, including variations in emergency provision. These are local examples, not a nationwide ranking of providers. ${cite('shanghai','Shanghai service-model comparison.')} Shanghai's international medical development policy also covers both private institutions and public-hospital international departments. A development policy does not guarantee a service at a particular institution. ${cite('innovation','Shanghai international medical policy.')} </p>
<h2>Questions for a non-urgent visit</h2>
<ul><li>Does this campus have the department I am seeking, and who can confirm the appropriate booking route?</li><li>What language support is available during consultation, investigations and follow-up?</li><li>Can the hospital provide an estimate separating consultation, investigations, medicines and other services?</li><li>Is this exact location and service line in my insurer's network?</li><li>If further assessment or transfer is necessary, how is it arranged?</li></ul>
<p>If you are unsure which department is appropriate, ask a hospital's clinical triage or consultation service. A navigation service can help you find official contact details but cannot decide your diagnosis or treatment.</p>
<h2>Compare the full visit, not just registration fees</h2>
<p>Ask for the currency, estimated inclusions, deposit rules and refund process. A consultation price is not the final cost of a course of care. Check accepted payment methods at the intended counter; card-network availability depends on the merchant and terminal. ${cite('cards','Official practical payment guidance.')} </p>
<h2>Common questions</h2>
<h3>Is a higher price evidence of better treatment?</h3><p>No price alone establishes clinical suitability. Ask about the relevant service and discuss clinical questions with a qualified practitioner.</p>
<h3>Can insurance determine which option is practical?</h3><p>It can affect your financial arrangements, but coverage is not a clinical recommendation. Read our ${related('chinese-hospitals-international-insurance','international insurance guide')} before confirming a booking.</p>
`
},
'international-department-chinese-hospital': {
 sources: ['innovation','beijing','zhongnan','pumch'],
 content: `
<p><strong>An international department is a service unit or pathway offered by a particular hospital.</strong> The name may describe language coordination, appointments or a different service setting. It does not, by itself, establish a separate hospital, a foreign regulatory system, universal insurance coverage or a guaranteed clinical outcome.</p>
<h2>What the term means in practice</h2>
<p>Shanghai's international medical development policy discusses both private medical institutions and international departments in public hospitals. That illustrates why an international department should not be confused with private ownership. Ask which legal institution, campus and clinical department will actually provide your care. ${cite('innovation','Shanghai international medical development policy.')} </p>
<h2>Which services should you verify?</h2>
<p>Beijing's official guide lists named international medical services and other facilities offering foreign-language support. Inclusion in a city guide is a starting point for enquiries, not a promise that every service is available in every language or at every hour. ${cite('beijing','Beijing medical-service directory.')} </p>
<ul><li><strong>Consultation language:</strong> does the clinician speak your language, or is interpretation arranged separately?</li><li><strong>Continuity:</strong> is support available for imaging, pharmacy instructions, hospital admission and results?</li><li><strong>Appointment terms:</strong> what is confirmed, what remains subject to assessment, and what happens if a clinician's schedule changes?</li><li><strong>Fees:</strong> which consultation or coordination services are charged separately?</li><li><strong>After-hours access:</strong> which department handles urgent enquiries, and does the campus provide emergency care?</li></ul>
<h2>Booking and identity checks</h2>
<p>Use the department's official published channel. For example, Zhongnan Hospital's international outpatient instructions describe original identity documents, including passports, and distinguish hospital and insurer-assisted booking. This is that hospital's process; other international departments can operate differently. ${cite('zhongnan','Zhongnan Hospital outpatient instructions.')} </p>
<p>Before travelling, request a written confirmation showing the hospital, campus, department, date, time and registration requirements. Confirm whether an ordinary outpatient appointment can be used in the international department; do not assume the two channels are interchangeable.</p>
<h2>Insurance acceptance does not mean all costs are covered</h2>
<p>Peking Union Medical College Hospital's IMS insurance guidance tells patients to check their policy and explains that costs outside coverage may remain payable even with direct billing. Ask both the hospital and insurer about your exact policy and planned service. A hospital's insurer list is not a substitute for a coverage decision. ${cite('pumch','PUMCH IMS commercial insurance guidance.')} </p>
<h2>Common questions</h2>
<h3>Is the international department always clinically better?</h3><p>No. Service arrangements and clinical suitability are separate issues. Only the treating clinical team can assess the care you need.</p>
<h3>Can FlorishMed guarantee an appointment or admission?</h3><p>No. FlorishMed provides non-clinical navigation information. Hospitals control appointment availability, clinical acceptance and admission. For a wider comparison, read ${related('public-vs-private-hospitals-china','public hospitals, private hospitals and international departments')}.</p>
`
},
'book-hospital-appointment-china-foreigner': {
 sources: ['beijing','visit','zhongnan','online','privacy'],
 content: `
<p><strong>Foreigners can use hospital-supported booking routes, but there is no single nationwide appointment system that works identically for every passport holder.</strong> Begin with the hospital's official website or a local government healthcare portal, then verify the route for your identification document and intended clinic.</p>
<h2>Step 1: identify the exact service</h2>
<p>Record the hospital's Chinese name, campus and ordinary or international outpatient service. Ask hospital staff which department can handle your enquiry; clinical triage belongs to the hospital. A search result, map listing or social-media account with a similar name is not proof that you have reached the official booking service.</p>
<h2>Step 2: choose a verified appointment channel</h2>
<p>Beijing's medical guide describes an English-language appointment route through the International Service Beijing mini program and Beijing 114 services. This is a Beijing example, not a national platform. ${cite('beijing','Official Beijing booking guidance.')} Shanghai's local hospital guide describes hospital hotline and online booking options. Availability must be checked with the selected hospital. ${cite('visit','Shanghai appointment guidance.')} </p>
<p>Some international departments publish their own channels. Zhongnan Hospital, for example, describes hospital and insurer-assisted routes. Use only the channel currently published by the institution, and obtain confirmation of any third party's role before sharing documents or making payments. ${cite('zhongnan','Hospital-specific booking example.')} </p>
<h2>Step 3: prepare consistent registration details</h2>
<ul><li>Use your name and passport details exactly as required by the hospital.</li><li>Ask whether the platform accepts your document type and international mobile number.</li><li>Check whether you need an initial in-person patient-record setup.</li><li>Keep the confirmation, booking reference and cancellation instructions.</li><li>Confirm whether registration fees are due before arrival or at check-in.</li></ul>
<p>If an app only accepts a Chinese identity number, do not enter somebody else's details. Ask the hospital for its passport registration route. An app error is not, on its own, a decision that the hospital cannot see foreign patients.</p>
<h2>Step 4: distinguish booking from online medical care</h2>
<p>An administrative appointment request is different from an online diagnosis or prescription. The national Internet Diagnosis and Treatment Management Measures (Trial) restrict internet diagnosis and treatment of first-visit patients. Do not assume a booking conversation authorizes remote treatment or guarantees a prescription; the provider must determine the permitted clinical pathway. ${cite('online','National internet diagnosis and treatment rules.')} </p>
<h2>Step 5: confirm attendance and protect documents</h2>
<p>Ask when and where to arrive, how to cancel, and whether the booked slot is a check-in window rather than an exact consultation time. Share only the information needed through a verified channel. China's Personal Information Protection Law treats health information as sensitive and requires necessity and protective measures; ask the recipient how it will use and safeguard your records. ${cite('privacy','Personal Information Protection Law.')} </p>
<h2>Common questions</h2>
<h3>Does a reservation guarantee admission or a particular treatment?</h3><p>No. Booking, consultation, clinical assessment and admission are separate stages.</p>
<h3>What should I bring?</h3><p>Use our ${related('prepare-before-doctor-visit-china','first-visit preparation checklist')} and follow the hospital's own instructions.</p>
`
},
'prepare-before-doctor-visit-china': {
 sources: ['visit','cards','records','privacy','institutions'],
 content: `
<p><strong>Prepare a compact visit folder, a clear set of questions and a way to pay.</strong> This checklist is for arranging a non-emergency visit in mainland China. It does not tell you which tests or treatments to request; those decisions require assessment by qualified clinicians.</p>
<h2>Your identity and appointment folder</h2>
<p>Bring your original valid passport, booking confirmation, hospital patient card if already issued, and insurance information if relevant. Shanghai's hospital guide describes passport registration and a patient card. Confirm the document rules for your chosen institution, including any requirements for a child or accompanying representative. ${cite('visit','Official registration and visit guide.')} </p>
<ul><li>Save the exact hospital campus and department address in Chinese.</li><li>Check the required arrival time and patient-record setup process.</li><li>Keep the official contact number and your booking reference accessible offline.</li></ul>
<h2>A brief, accurate health summary</h2>
<p>Prepare a timeline of the concern you want to discuss, existing diagnoses, medicines and supplements, allergies, and relevant prior reports. Include medicine names and packaging where helpful. Ask the hospital whether it needs translated documents and whether original imaging files are useful. A translated summary is an aid to communication, not a new diagnosis or a replacement for the original record.</p>
<p>Write down your main questions: What does the clinician need to assess? When will results be available? Who explains them? What follow-up arrangements apply after you leave the city? If any instruction is unclear, ask for clarification before agreeing to a procedure.</p>
<h2>Language support, payment and practical needs</h2>
<p>Ask whether the consultation and subsequent steps have language support, and whether interpretation is separately charged. Check accessibility needs, companion rules and the expected length of the visit directly with the hospital.</p>
<p>Confirm the accepted payment channel and a backup. An international card can depend on the terminal and card network; successful mobile-wallet setup is not proof that a particular hospital payment will work. ${cite('cards','Official payment-method guidance.')} Ask what the estimate includes. National medical-institution regulations require publication of service information and charging standards; request an explanation of unfamiliar charges. ${cite('institutions','Medical-institution regulation.')} </p>
<h2>Do not change preparation or medicines on your own</h2>
<p>Follow the hospital's specific preparation instructions. Do not fast, stop prescribed medicines or change doses simply because you expect a test. Ask the treating team what applies to your appointment and relevant existing conditions.</p>
<h2>Records, consent and privacy</h2>
<p>Before leaving, ask how to obtain consultation notes, invoices, investigation reports and relevant imaging, including identification or authorization requirements for copies. National medical-records provisions set out a process for requesting copies; they do not guarantee that every document is immediately available in English or in your preferred format. ${cite('records','Medical-records rules.')} </p>
<p>Health data is sensitive personal information under Chinese law. For non-clinical navigation enquiries, avoid sending full medical records through an ordinary website form. Ask what is necessary, who will receive it and which secure hospital channel should be used. ${cite('privacy','Personal Information Protection Law.')} </p>
<h2>Common question: should I arrange insurance before the visit?</h2>
<p>Check any existing policy and required authorization early. Buying a policy after a concern arises does not establish that the concern is covered. Read the ${related('chinese-hospitals-international-insurance','international insurance checklist')} and obtain the insurer's written answer.</p>
`
},
'chinese-hospitals-international-insurance': {
 sources: ['pumch','zhongnan','social','beijing'],
 content: `
<p><strong>Some hospitals in China offer direct billing with selected international or commercial insurers.</strong> A foreign insurance card alone is not a payment guarantee. Confirm the exact policy, hospital campus, service line and proposed visit with both the insurer and hospital before relying on coverage.</p>
<h2>Direct billing and reimbursement are different</h2>
<p>With direct billing, the hospital and insurer arrange settlement for eligible charges. With reimbursement, you pay first and submit a claim under the policy. PUMCH's international medical service explains that patients outside its direct-billing arrangements may need to pay upfront and claim later; it also notes that uncovered costs may remain payable under direct billing. This is a hospital example, not a promise about another provider. ${cite('pumch','PUMCH IMS insurance questions.')} </p>
<h2>Ask the insurer these questions</h2>
<ul><li>Is this exact campus and ordinary, VIP or international department in my network?</li><li>Does my policy cover the reason for this visit in mainland China?</li><li>Do outpatient visits, hospital admission and particular investigations have different requirements?</li><li>Is prior authorization, a referral or a guarantee of payment required?</li><li>What deductible, co-payment, limit or exclusion could apply?</li><li>Which documents, language or translation, submission channel and claim deadline are required?</li></ul>
<p>These are questions to check against your contract, not statements that every policy imposes the same conditions. Keep a written response and reference number. Hospital network participation and a particular claim's eligibility are separate matters.</p>
<h2>Ask the hospital these questions</h2>
<p>Confirm which insurer or administrator it works with, whether your authorization has arrived, and which charges you may need to pay yourself. Ask about deposits and the documents needed at check-in. Zhongnan Hospital's published international outpatient process, for example, describes a direct-payment authorization letter for insurer-arranged visits. Other hospitals may use different requirements. ${cite('zhongnan','Hospital-specific direct-payment process.')} </p>
<h2>International insurance is not Chinese basic medical insurance</h2>
<p>Foreigners legally employed in China fall within employment-related social-insurance rules, including employee basic medical insurance, with applicable treaty provisions and individual circumstances requiring confirmation. Those rules do not mean every visiting tourist is enrolled, or that commercial insurance and basic medical insurance are interchangeable. Ask your employer and the local social-insurance administrator about your status. ${cite('social','Social-insurance measures, revised in 2024.')} </p>
<h2>Keep records even when direct billing is arranged</h2>
<p>Ask for a consultation record, itemized charges and official receipts or invoices, and any additional documents specified by the insurer. Check that the name, date and provider match the claim. Do not assume an English bill is automatically available. Store documents securely and send them only through the insurer's verified claims channel.</p>
<h2>Common questions</h2>
<h3>Does an insurer's logo on a hospital website mean my visit is fully covered?</h3><p>No. Confirm your policy and service with both parties. Beijing's official guide describes institution-specific insurer arrangements rather than universal acceptance. ${cite('beijing','Beijing commercial-insurance guidance.')} </p>
<h3>Should I wait for authorization in an emergency?</h3><p>Seek emergency medical assistance without waiting for routine navigation enquiries. Contact the insurer as soon as practicable under its emergency-notification process. Coverage remains a policy decision, not a promise made by this website.</p>
<p>For payment preparation, see ${related('prepare-before-doctor-visit-china','what to prepare before a hospital visit')}.</p>
`
}
};
