// Edit site content here
const DATA = {
 skills: [
  ["Languages","software","Python, JavaScript (ES6+), HTML5, CSS3, Java"],
  ["Web Development","software","React.js, Node.js, Express.js, MongoDB (MERN Stack), REST APIs, Responsive Design"],
  ["Tools & Platforms","software","Git, GitHub, VS Code, Docker (Workshop-level), GitHub Actions (Workshop-level), Arduino IDE"],
  ["Hardware & IoT","hardware","ESP32 / ESP32-C3, OLED Displays (SSD1306), I2C/BLE Protocols, I2S Audio Modules"],
  ["Core Focus","data","Data Structures & Algorithms (Python), Full-Stack Development, AI Tools & Automation"]
 ],
 // links: [label, url]. An empty url shows as [TODO]
 projects: [
  {name:"Munshi Ji",img:"Munshiji.png",kind:"Personal finance and expense analytics dashboard",stack:["HTML","CSS","JavaScript","Node.js","Express.js","MongoDB"],
   about:["Full-stack app to track expenses, manage budgets and analyse UPI transactions, with CSV export.","RESTful APIs with Express.js and MongoDB schemas for transaction and budget storage. Secrets are secured via .env and .gitignore."],links:[["Live demo",""],["GitHub",""]]},
  {name:"ESP32 Spotify Keychain",img:"Keychain.png",kind:"Bluetooth keychain and desk dashboard",stack:["ESP32","C / Arduino IDE","SSD1306 OLED","BLE"],
   about:["Compact Wi-Fi/BLE desk dashboard and Spotify media-control keychain using an ESP32 and an OLED over I2C.","LEDs and current-limiting resistors give real-time status feedback."],links:[["Photo / video",""],["GitHub",""]]},
  {name:"Developer Portfolio",img:"Website.png",kind:"Personal portfolio website",stack:["HTML5","CSS3","JavaScript"],
   about:["Responsive portfolio showcasing technical skills, certifications and software projects.","Clean navigation and modern UI components for recruiters and peers."],links:[["Live site","https://naitikbuildsai.netlify.app"]]}
 ],
 // [date, title, detail]
 education: [
  ["Expected 2030","B.Tech in Computer Engineering","K. J. Somaiya Institute of Technology (KJSIT), Mumbai"],
  ["2024 to 2026","Junior College","Lokmanya Tilak International School"]
 ],
 // To show a certificate: put the file in certificates/ and type its name in "file", e.g. file:"web-dev.pdf"
 certifications: [
  {date:"Expected January 2027",title:"Data Structures & Algorithms (Python)",detail:"Certification",badge:"In progress",file:""},
  {date:"November 2026",title:"Ultimate Web Development (Full-Stack), CodeWithHarry",detail:"HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB, Git and GitHub.",file:"WebDev.pdf"},
  {date:"Certification",title:"AI Tools & Productivity, be10x",detail:"Applied AI workflows and prompt engineering for productivity and development.",file:"AI.pdf"},
  {date:"Workshop",title:"S4DS KJSIT DevOps Workshop",detail:"Attendee. Introductory hands-on exposure to Docker and GitHub Actions.",file:"DevOps.pdf"}
 ]
};
