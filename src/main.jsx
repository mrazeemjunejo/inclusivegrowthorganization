import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Menu, X, HeartHandshake, GraduationCap, HeartPulse,
  UsersRound, Sprout, HandHeart, ShieldCheck, Leaf, BriefcaseBusiness,
  MapPin, MessageCircle, CalendarDays, Target, Eye, Compass, ChevronRight,
  Facebook, CheckCircle2, Globe2, Building2, Handshake, BookOpen, Trophy
} from "lucide-react";
import "./style.css";

const WHATSAPP = "923470388985";
const FB_URL = "https://facebook.com/inclusivegrowth.org";
const whatsappLink = (message="Assalam-o-Alaikum, I would like to know more about Inclusive Growth Welfare Organization.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const executive = [
  ["President", "Muhammad Azeem Junejo", "M"],
  ["Vice President", "Zafrullah Lashari", "Z"],
  ["General Secretary", "Naeem Ali Junejo", "N"],
  ["Finance Secretary", "Najab Ali Lashari", "N"],
  ["Information Secretary", "Shahjahan Lashari", "S"]
];
const generalMembers = [
  "Wali Muhammad", "Wahab Lashari", "Shoaib Muhammad", "Shahzad Ali",
  "Muhammad Saleem", "Talib Mari", "Fida Hussain", "Aresha Jarwar",
  "Abhiha Jarwar", "Momal Jarwar"
];

const focusAreas = [
  {icon: GraduationCap, title:"Education Support", text:"Encouraging learning opportunities, educational awareness and support for children and young people."},
  {icon: HeartPulse, title:"Health & Wellbeing", text:"Promoting community health awareness, wellbeing and access to reliable health information."},
  {icon: UsersRound, title:"Youth Empowerment", text:"Building youth leadership, participation, confidence and positive community engagement."},
  {icon: Leaf, title:"Climate & Environment", text:"Supporting plantation, climate resilience, disaster preparedness and environmental responsibility."},
  {icon: ShieldCheck, title:"Gender Equality & Protection", text:"Raising awareness about gender-based violence, dignity, equal rights and peaceful communities."},
  {icon: BriefcaseBusiness, title:"Skills & Livelihoods", text:"Connecting community members with skills development, livelihood information and employment guidance."}
];

const pastActivities = [
  "Sports Gala for Students Collaboration (S&Y/ADS)",
  "Climate Resilience and Disaster Management",
  "Plantation",
  "Awareness campaign on implementation of the Sindh Hindu Marriage Act, 2015",
  "Awareness and advocacy against gender-based violence",
  "Rural Women Day data awareness – GBC (Maji Project)",
  "Youth Sports Academy"
];

const proposedCalendar = [
  ["15 January 2027", "Community sports & youth engagement day", "Sports"],
  ["12 February 2027", "Education awareness and student motivation session", "Education"],
  ["08 March 2027", "Women’s rights, dignity and gender equality awareness", "Inclusion"],
  ["22 April 2027", "Plantation and Earth Day community activity", "Climate"],
  ["05 June 2027", "Climate resilience and disaster preparedness awareness", "Climate"],
  ["12 August 2027", "International Youth Day: leadership and skills session", "Youth"],
  ["10 October 2027", "Community health and wellbeing awareness session", "Health"],
  ["25 November 2027", "Community dialogue on prevention of gender-based violence", "Inclusion"]
];

function LogoMark(){
  return <div className="brand-mark"><img src="/igo-logo.png" alt="Inclusive Growth Welfare Organization logo" /></div>;
}
function SectionTitle({eyebrow, title, text, light=false}) {
  return <div className={`section-title ${light?"light":""}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div>;
}
function Header(){
  const [open,setOpen]=useState(false);
  const links=[["About","about"],["Our Work","work"],["Projects","projects"],["Activities","activities"],["Team","team"],["Contact","contact"]];
  return <header className="header">
    <a className="brand" href="#home"><LogoMark/><span className="brand-name">Inclusive Growth<small>Welfare Organization</small></span></a>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?"nav open":"nav"}>{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href={whatsappLink("Hello, I want to connect with Inclusive Growth Welfare Organization.")} target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={16}/></a></nav>
  </header>;
}
function App(){
  return <><Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-content">
          <div className="pill"><span/> COMMUNITY • DIGNITY • OPPORTUNITY</div>
          <h1>Growing together.<br/><span>Creating inclusive</span><br/>communities.</h1>
          <p className="hero-copy">We are a community-focused welfare organization working to expand opportunity, strengthen local voices and support a healthier, fairer and more resilient society.</p>
          <div className="hero-actions"><a className="btn primary" href="#work">Explore our work <ArrowUpRight size={18}/></a><a className="btn secondary" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Contact us</a></div>
          <div className="hero-meta"><span><MapPin size={16}/> Mirpurkhas, Sindh, Pakistan</span><span><ShieldCheck size={16}/> Community-led welfare</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-top"><span className="visual-kicker">Together for welfare</span><LogoMark/></div>
          <div className="visual-bottom"><div className="visual-stat"><strong>People</strong><span>at the heart of progress</span></div><div className="visual-stat"><strong>Purpose</strong><span>with local action</span></div><div className="visual-stat"><strong>Partnership</strong><span>for lasting change</span></div></div>
          <div className="visual-sun"/><div className="visual-hills"/><div className="visual-person p1"/><div className="visual-person p2"/><div className="visual-person p3"/>
        </div>
      </section>

      <section className="trust-strip"><div><HeartHandshake/><span>Serving communities</span></div><div><GraduationCap/><span>Education & opportunity</span></div><div><Sprout/><span>Resilient environment</span></div><div><UsersRound/><span>Inclusive participation</span></div></section>

      <section className="section about" id="about">
        <div className="about-intro"><SectionTitle eyebrow="WHO WE ARE" title="A local vision for shared progress." text="Inclusive Growth Welfare Organization (IGO) is a community-oriented welfare organization based in the Mirpurkhas area of Sindh, Pakistan. We believe every person deserves dignity, equal opportunity and a meaningful voice in community development."/></div>
        <div className="about-card"><div className="about-icon"><HeartHandshake size={30}/></div><h3>Welfare for all. Serving humanity.</h3><p>We aim to bring people together around practical community priorities — from education and health awareness to youth development, environmental action and social protection.</p><a href="#contact" className="text-link">Connect with our team <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="vision-section">
        <div className="vision-grid">
          <article className="vision-card"><div className="round-icon"><Eye/></div><span className="eyebrow">OUR VISION</span><h3>An inclusive and empowered society.</h3><p>To create an inclusive and empowered society where everyone enjoys equal rights, dignity and opportunities.</p></article>
          <article className="vision-card featured"><div className="round-icon"><Target/></div><span className="eyebrow">OUR MISSION</span><h3>Empowering people and communities.</h3><p>To empower people, women and communities through education, leadership, social awareness, good governance and sports development.</p></article>
          <article className="vision-card"><div className="round-icon"><Compass/></div><span className="eyebrow">OUR MANDATE</span><h3>Rights, equality and sustainable development.</h3><p>Promoting human rights, equality, education, environmental sustainability, good governance and community development through awareness, advocacy, capacity building and partnerships.</p></article>
        </div>
      </section>

      <section className="section work" id="work">
        <SectionTitle eyebrow="OUR FOCUS AREAS" title="Practical action. Meaningful change." text="Our work is shaped around community needs and the belief that inclusive growth requires opportunity across every part of life."/>
        <div className="focus-grid">{focusAreas.map(({icon:Icon,title,text},i)=><article className="focus-card" key={title}><div className={`focus-icon tone-${i}`}><Icon size={24}/></div><h3>{title}</h3><p>{text}</p><span className="card-arrow"><ArrowUpRight size={18}/></span></article>)}</div>
      </section>

      <section className="project-section" id="projects">
        <div className="project-copy"><span className="eyebrow">CURRENT PROJECT</span><h2>Manzil Project</h2><p className="project-sub">By Civil Society Support Programme (CSSP)</p><p>IGO highlights the Manzil Project as a current community initiative associated with the Civil Society Support Programme (CSSP). The project section can be updated with verified objectives, activities, beneficiaries and progress as implementation details are confirmed.</p><div className="project-note"><CheckCircle2 size={18}/> Project information presented as supplied by the organization.</div></div>
        <div className="project-art"><div className="project-ring ring-a"/><div className="project-ring ring-b"/><div className="project-center"><HandHeart size={58}/><strong>MANZIL</strong><span>Community pathways</span></div><div className="project-tag tag-a">Participation</div><div className="project-tag tag-b">Opportunity</div><div className="project-tag tag-c">Empowerment</div></div>
      </section>

      <section className="section livelihood">
        <div className="livelihood-visual"><div className="livelihood-shape"><BriefcaseBusiness size={52}/><span>ROZGAR</span></div><div className="floating-label"><MapPin size={16}/> UC Kheerao</div></div>
        <div className="livelihood-copy"><span className="eyebrow">COMMUNITY LIVELIHOODS</span><h2>Rozgar Center</h2><p className="location-line"><MapPin size={18}/> UC Kheerao, District Mirpurkhas</p><p>A community-facing point for employment guidance and livelihood-related information. The Rozgar Center is intended to help local people connect with information about work opportunities, skills development and available support.</p><a className="btn primary" href={whatsappLink("Hello, I would like information about the Rozgar Center in UC Kheerao.")} target="_blank" rel="noreferrer">Ask about Rozgar Center <ArrowUpRight size={18}/></a></div>
      </section>

      <section className="section activities" id="activities">
        <SectionTitle eyebrow="COMMUNITY ENGAGEMENT" title="Activities that bring people together." text="The organization’s activity display for 2025–26 lists the following areas of engagement."/>
        <div className="activity-list">{pastActivities.map((item,i)=><div className="activity-row" key={item}><span className="activity-number">{String(i+1).padStart(2,"0")}</span><span>{item}</span><ChevronRight size={18}/></div>)}</div>
        <div className="calendar-head"><div><span className="eyebrow">PROPOSED CALENDAR</span><h3>Suggested community activity dates · 2027</h3><p>These are proposed dates for planning, not a claim that events have already taken place. Please confirm before publishing event announcements.</p></div><CalendarDays size={34}/></div>
        <div className="calendar-grid">{proposedCalendar.map(([date,title,tag])=><article className="calendar-card" key={date}><span className="calendar-tag">{tag}</span><strong>{date}</strong><p>{title}</p></article>)}</div>
      </section>

      <section className="team-section" id="team">
        <div className="section"><SectionTitle eyebrow="OUR PEOPLE" title="The team behind IGO." text="Meet the executive body and general members named in the organization’s shared records."/></div>
        <div className="team-inner"><div className="team-label"><span>01 / EXECUTIVE BODY</span><h3>Leadership & responsibility</h3></div><div className="executive-grid">{executive.map(([role,name,initial],i)=><article className="member-card" key={role}><div className={`avatar avatar-${i}`}>{initial}</div><div><span>{role}</span><h4>{name}</h4></div></article>)}</div>
        <div className="team-label general-label"><span>02 / GENERAL MEMBERS</span><h3>Community members</h3></div><div className="general-grid">{generalMembers.map((name,i)=><div className="general-member" key={name}><span>{String(i+1).padStart(2,"0")}</span>{name}</div>)}</div></div>
        <p className="privacy-note"><ShieldCheck size={16}/> Members’ CNIC numbers and private identification details are intentionally not published.</p>
      </section>

      <section className="section join-section" id="contact">
        <div className="join-card"><div><span className="eyebrow">LET’S WORK TOGETHER</span><h2>Be part of inclusive growth.</h2><p>Have a question, want to volunteer, or wish to discuss a community initiative? Reach out to our team.</p></div><a className="btn white" href={whatsappLink("Assalam-o-Alaikum, I would like to connect with Inclusive Growth Welfare Organization.")} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp our team <ArrowUpRight size={18}/></a></div>
        <div className="contact-grid"><div className="contact-item"><span className="contact-icon"><MapPin/></span><div><small>LOCATION</small><strong>Mirpurkhas, Sindh, Pakistan</strong></div></div><a className="contact-item" href={whatsappLink()} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle/></span><div><small>WHATSAPP</small><strong>+92 347 0388985</strong></div><ArrowUpRight size={17}/></a><a className="contact-item" href={FB_URL} target="_blank" rel="noreferrer"><span className="contact-icon"><Facebook/></span><div><small>FACEBOOK</small><strong>inclusivegrowth.org</strong></div><ArrowUpRight size={17}/></a></div>
      </section>
    </main>
    <footer className="footer"><div className="footer-brand"><LogoMark/><div><strong>Inclusive Growth Welfare Organization</strong><span>Welfare for All · Serving Humanity</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Inclusive Growth Welfare Organization. All rights reserved.</span><span>Mirpurkhas, Sindh, Pakistan</span></div></footer>
    <a className="whatsapp-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  </>;
}

createRoot(document.getElementById("root")).render(<App/>);
