import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Bell, BookOpen, Bot, BriefcaseBusiness, CalendarDays, Check, ChevronRight,
  CircleHelp, Code2, Compass, FileText, Flame, GraduationCap, Hash, Heart, Lightbulb,
  Menu, MessageCircle, MoreHorizontal, Plus, Rocket, Send, Sparkles, Target, Trophy,
  UserRound, X, Zap
} from 'lucide-react';
import './styles.css';

const initialMilestones = [
  { id: 1, title: 'Learn Python fundamentals', meta: 'Learning sprint · 4 lessons', tag: 'In progress', status: 'current' },
  { id: 2, title: 'Build your first weather app', meta: 'Project milestone · 2 weeks', tag: 'Next up', status: 'next' },
  { id: 3, title: 'Apply to a summer hackathon', meta: 'Opportunity · By May 18', tag: 'Upcoming', status: 'next' },
  { id: 4, title: 'Publish your first portfolio', meta: 'Career asset · 30 days', tag: 'Long-term', status: 'next' },
];

const opportunities = [
  { id: 1, title: 'Google AI Build Challenge', org: 'Google for Developers', type: 'Hackathon', mode: 'Remote', deadline: '5 days left', color: '#e8b46d', letters: 'G' },
  { id: 2, title: 'Microsoft Imagine Cup', org: 'Microsoft', type: 'Competition', mode: 'Remote', deadline: '12 days left', color: '#70a9f5', letters: 'M' },
  { id: 3, title: 'Front-end Intern · Summer', org: 'Figma', type: 'Internship', mode: 'On-site', deadline: '18 days left', color: '#ef8fb2', letters: 'F' },
  { id: 4, title: 'Women in Tech Scholarship', org: 'TechSpark Foundation', type: 'Scholarship', mode: 'Remote', deadline: '24 days left', color: '#7ce3bd', letters: 'T' },
];

const starterProjects = [
  { title: 'StudyFlow', label: 'In progress', meta: 'React · APIs', color: '#8f85ff' },
  { title: 'Moodboard AI', label: 'Completed', meta: 'Python · ML', color: '#7ce3bd' },
  { title: 'EcoTrack', label: 'In progress', meta: 'Design · Research', color: '#ff9b7a' },
];

const navSections = [
  { label: 'Workspace', items: [
    ['Overview', 'overview', Compass], ['My Roadmap', 'roadmap', Target], ['Learning Hub', 'learning', BookOpen], ['Projects', 'projects', Rocket]
  ] },
  { label: 'Discover', items: [
    ['Career Paths', 'paths', BriefcaseBusiness], ['Opportunities', 'opportunities', Trophy], ['Applications', 'applications', FileText]
  ] },
];

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue];
}

function Sidebar({ active, setActive, onAura }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Sparkles size={16} /></div><div className="brand-name">Career<span>OS</span></div></div>
    {navSections.map(section => <div className="nav-section" key={section.label}><div className="eyebrow">{section.label}</div>{section.items.map(([label, id, Icon]) => <button className={`nav-item ${active === id ? 'active' : ''}`} key={id} onClick={() => setActive(id)}><Icon size={15} /><span>{label}</span>{id === 'opportunities' && <span className="nav-count">4</span>}</button>)}</div>)}
    <div className="nav-section"><div className="eyebrow">Support</div><button className="nav-item" onClick={onAura}><Bot size={15} /><span>Ask Aura</span></button><button className="nav-item"><CircleHelp size={15} /><span>Help center</span></button></div>
    <div className="sidebar-bottom"><div className="profile"><div className="avatar">AS</div><div className="profile-info"><strong>Aarav Sharma</strong><span>Class 10 · Explorer</span></div><MoreHorizontal size={15} color="#7f86a0" /></div></div>
  </aside>;
}

function Topbar({ onAura }) {
  return <div className="topbar"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><strong>Overview</strong></div><div className="top-actions"><button className="icon-button"><Bell size={15} /></button><button className="icon-button" onClick={onAura}><MessageCircle size={15} /></button><div className="avatar responsive-only">AS</div></div></div>;
}

function Stats() {
  const stats = [['Roadmap progress', '32%', '↑ 8% this week', Target, '#a89dff'], ['Learning streak', '7 days', '↑ Best this month', Flame, '#ff9b7a'], ['Projects shipped', '3', '↑ 1 this month', Rocket, '#7ce3bd'], ['Career readiness', '68/100', '↑ 12 points', Zap, '#ffd878']];
  return <div className="stats-grid">{stats.map(([label, value, foot, Icon, color]) => <div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><Icon size={14} color={color} /></div><div className="stat-value">{value}</div><div className="stat-foot"><ArrowUpRight size={11} />{foot}</div></div>)}</div>;
}

function Hero({ onAura }) {
  return <section className="hero-card"><div className="hero-copy"><div className="hero-kicker"><Sparkles size={12} /> Aura has a plan for you</div><h2>Your next chapter starts with one small win.</h2><p>You’re building a strong foundation, Aarav. Complete one learning sprint today and you’ll be 8% closer to your summer goal.</p><div className="hero-progress"><div className="progress-row"><span>Weekly momentum</span><strong>4 / 6 actions</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: '66%' }} /></div></div><button className="primary-button" style={{ marginTop: 16 }} onClick={onAura}>View my action plan <ArrowUpRight size={14} /></button></div></section>;
}

function Roadmap({ milestones, setMilestones }) {
  const toggle = id => setMilestones(items => items.map(item => item.id === id ? { ...item, status: item.status === 'done' ? 'next' : 'done' } : item));
  return <section className="panel"><div className="panel-header"><div><div className="panel-title">Your roadmap</div><div className="panel-subtitle">Software Engineering · Foundation phase</div></div><button className="link-button">View full roadmap <ChevronRight size={12} style={{verticalAlign:'-2px'}} /></button></div><div className="roadmap-list">{milestones.map(item => <div className={`milestone ${item.status}`} key={item.id}><div className="milestone-dot" /><div className="milestone-card"><button className="milestone-check" onClick={() => toggle(item.id)}>{item.status === 'done' && <Check size={11} />}</button><div className="milestone-info"><strong>{item.title}</strong><span>{item.meta}</span></div><span className="milestone-tag">{item.tag}</span></div></div>)}</div></section>;
}

function CareerPaths() {
  const [selected, setSelected] = useState('Software Engineering');
  const paths = [['Software Engineering', 'Build the future with code', Code2, '#9188ff'], ['AI / ML Specialist', 'Turn data into decisions', Sparkles, '#77dcae'], ['Product Design', 'Make technology feel human', Heart, '#f3967c']];
  return <section className="panel"><div className="panel-header"><div><div className="panel-title">Explore your paths</div><div className="panel-subtitle">Based on your interests & assessment</div></div><button className="link-button">Explore all <ChevronRight size={12} style={{verticalAlign:'-2px'}} /></button></div><div className="path-cards">{paths.map(([name, desc, Icon, color]) => <button className={`path-card ${selected === name ? 'selected' : ''}`} key={name} onClick={() => setSelected(name)}><div className="path-icon" style={{ background: `${color}18`, color }}><Icon size={14} /></div><strong>{name}</strong><span>{desc}</span></button>)}</div><div style={{marginTop:14, color:'#aaa8d5', fontSize:10}}><Sparkles size={11} style={{verticalAlign:'-2px', marginRight:5}} />Your assessment highlights curiosity, problem-solving, and creative confidence.</div></section>;
}

function LearningHub() {
  const lessons = [['Python foundations', 'Module 3 of 6 · 25 min', '#7569e4', Code2, 'Continue'], ['How the internet works', 'Module 1 of 4 · 18 min', '#315a98', Compass, 'Start'], ['Build with public APIs', 'Challenge · 35 min', '#9d5c49', Zap, 'Start']];
  return <section className="panel"><div className="panel-header"><div><div className="panel-title">Keep learning</div><div className="panel-subtitle">Picked for your current sprint</div></div><button className="link-button">Learning hub <ChevronRight size={12} style={{verticalAlign:'-2px'}} /></button></div><div className="learning-list">{lessons.map(([title, meta, color, Icon, action]) => <div className="learning-item" key={title}><div className="lesson-icon" style={{background:color}}><Icon size={15}/></div><div className="lesson-text"><strong>{title}</strong><span>{meta}</span></div><span className="lesson-status">{action}</span><ChevronRight size={13} color="#747b96" /></div>)}</div></section>;
}

function AuraDrawer({ close, projects, addProject }) {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [planGenerated, setPlanGenerated] = useState(false);
  const send = () => { if (!message.trim()) return; setReply(`Good question. I’d start with one small experiment this week: ${message.trim().replace(/[?.!]+$/, '')}. I’ll add it to your next action plan.`); setMessage(''); };
  return <><div className="drawer-backdrop" onClick={close} /><aside className="drawer"><button className="icon-button drawer-close" onClick={close}><X size={16}/></button><div className="aura-head"><div className="aura-orb"><Sparkles size={16}/></div><div><strong>Aura</strong><span>Your career co-pilot · Online</span></div></div><div className="drawer-title">Make this week count.</div><p>I’ve looked at your roadmap, recent learning, and goals. Here’s the clearest next move.</p><div className="nudge"><Zap size={15}/><p><b>Proactive nudge</b><br/>Google’s AI Build Challenge starts in 5 days and matches your Python level. Want to find a teammate?</p></div><div className="panel" style={{marginTop:14}}><div className="panel-header"><div><div className="panel-title">Weekly action plan</div><div className="panel-subtitle">Designed for 3–4 hours</div></div><button className="link-button" onClick={() => setPlanGenerated(true)}>{planGenerated ? 'Regenerated' : 'Generate'} <Sparkles size={11} style={{verticalAlign:'-2px'}} /></button></div><div className="roadmap-list"><div className="milestone done"><div className="milestone-dot"/><div className="milestone-card"><button className="milestone-check"><Check size={11}/></button><div className="milestone-info"><strong>Finish Python loops lesson</strong><span>Today · 25 minutes</span></div></div></div><div className="milestone current"><div className="milestone-dot"/><div className="milestone-card"><button className="milestone-check"/><div className="milestone-info"><strong>Build a weather API prototype</strong><span>Wed · 60 minutes</span></div></div></div><div className="milestone"><div className="milestone-dot"/><div className="milestone-card"><button className="milestone-check"/><div className="milestone-info"><strong>Draft your hackathon idea</strong><span>Sat · 30 minutes</span></div></div></div></div></div><div className="aura-message"><b>Ask me anything</b><br/>I can explain career paths, plan projects, review your next move, or help you prepare for opportunities.</div>{reply && <div className="chat-reply">{reply}</div>}<div className="aura-input"><input value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} placeholder="Ask Aura a career question..."/><button onClick={send}><Send size={14}/></button></div><div style={{marginTop:25, color:'#6f7693', fontSize:10, display:'flex', alignItems:'center', gap:6}}><MessageCircle size={12}/> Aura uses your workspace context to guide you.</div></aside></>;
}

function ProjectsView({ projects, setProjects }) {
  const [title, setTitle] = useState('');
  const [skill, setSkill] = useState('Beginner');
  const add = () => { if (!title.trim()) return; setProjects(prev => [...prev, { title: title.trim(), label: 'In progress', meta: `${skill} · New idea`, color: '#ff9b7a' }]); setTitle(''); };
  return <div><div className="page-title"><div><h1>Project portfolio</h1><p>Turn your curiosity into proof of work.</p></div><button className="primary-button" onClick={add}><Plus size={14}/> Add project</button></div><section className="panel"><div className="panel-header"><div><div className="panel-title">AI Project Planner</div><div className="panel-subtitle">Tell Aura what you want to practice and get a project blueprint.</div></div><Sparkles size={18} color="#a89dff"/></div><div className="project-form"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. A mindful study timer"/><select value={skill} onChange={e=>setSkill(e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><button onClick={add}><Plus size={15}/></button></div>{title && <div className="aura-message" style={{marginTop:0}}>Aura will map <b>{title}</b> into 3 milestones, recommend a stack, and write your first GitHub README.</div>}</section><section className="panel" style={{marginTop:14}}><div className="panel-header"><div><div className="panel-title">Your projects</div><div className="panel-subtitle">A living portfolio of your progress</div></div><span className="eyebrow">{projects.length} total</span></div><div className="project-list">{projects.map((project, i)=><div className="project-card" key={`${project.title}-${i}`}><div style={{height:4, borderRadius:4, background:project.color, marginBottom:12}}/><span className="project-label">{project.label}</span><strong>{project.title}</strong><span>{project.meta}</span><button className="link-button" style={{marginTop:13}}>Open project <ArrowUpRight size={11} style={{verticalAlign:'-2px'}}/></button></div>)}</div></section></div>;
}

function OpportunitiesView({ bookmarked, setBookmarked, applied, setApplied }) {
  const [filter, setFilter] = useState('All');
  const filtered = opportunities.filter(o => filter === 'All' || o.type === filter || o.mode === filter);
  return <div><div className="page-title"><div><h1>Opportunity hub</h1><p>Find the next place to stretch, build, and be seen.</p></div><button className="ghost-button"><CalendarDays size={14}/> My deadlines</button></div><section className="panel"><div className="filter-row">{['All','Hackathon','Competition','Internship','Scholarship','Remote'].map(item=><button key={item} className={`filter-chip ${filter===item?'active':''}`} onClick={()=>setFilter(item)}>{item}</button>)}</div><div className="opportunity-list">{filtered.map(item=><div className="opportunity" key={item.id}><div className="org-logo" style={{background:`${item.color}20`, color:item.color}}>{item.letters}</div><div className="opportunity-copy"><strong>{item.title}</strong><span>{item.org} · {item.mode} · {item.type}</span></div><div className="deadline">{item.deadline}</div><button className="icon-button" style={{width:28,height:28}} onClick={()=>setBookmarked(prev=>prev.includes(item.id)?prev.filter(id=>id!==item.id):[...prev,item.id])}>{bookmarked.includes(item.id)?<Heart size={13} fill="#a89dff" color="#a89dff"/>:<Heart size={13}/>}</button><button className="ghost-button" style={{padding:'7px 9px', fontSize:10}} onClick={()=>setApplied(prev=>prev.includes(item.id)?prev:[...prev,item.id])}>{applied.includes(item.id)?'Applied':'Apply'}</button></div>)}</div>{!filtered.length && <div className="empty-state">No opportunities match this filter yet.</div>}</section></div>;
}

function ApplicationsView({ applied, bookmarked }) {
  const cols = [['Saved', bookmarked.map(id=>opportunities.find(o=>o.id===id)).filter(Boolean)], ['Applied', applied.map(id=>opportunities.find(o=>o.id===id)).filter(Boolean)], ['In review', []]];
  return <div><div className="page-title"><div><h1>Application tracker</h1><p>Keep every opportunity moving forward.</p></div><span className="eyebrow">{applied.length} active applications</span></div><section className="panel"><div className="kanban">{cols.map(([name, items])=><div className="kanban-col" key={name}><div className="kanban-head">{name}<span>{items.length}</span></div>{items.map(item=><div className="kanban-card" key={item.id}><strong>{item.title}</strong><div style={{color:'#878fa9', marginTop:4}}>{item.org}</div></div>)}{!items.length && <div style={{color:'#636b86',fontSize:10,padding:'10px 0'}}>Nothing here yet</div>}</div>)}</div></section></div>;
}

function RoadmapView({ milestones, setMilestones }) {
  return <div><div className="page-title"><div><h1>My roadmap</h1><p>Small milestones, a much bigger direction.</p></div><button className="primary-button"><Plus size={14}/> Add milestone</button></div><Roadmap milestones={milestones} setMilestones={setMilestones}/><div style={{marginTop:14}}><CareerPaths/></div></div>;
}

function Overview({ milestones, setMilestones, onAura }) {
  return <><div className="page-title"><div><h1>Good morning, Aarav <span style={{color:'#a89dff'}}>✦</span></h1><p>Monday, April 15 · Your path is becoming clearer.</p></div><button className="primary-button" onClick={onAura}><Sparkles size={14}/> Ask Aura</button></div><Stats/><div className="dashboard-grid"><div style={{display:'flex',flexDirection:'column',gap:14}}><Hero onAura={onAura}/><Roadmap milestones={milestones} setMilestones={setMilestones}/><CareerPaths/></div><div style={{display:'flex',flexDirection:'column',gap:14}}><section className="panel aura-panel"><div className="aura-head"><div className="aura-orb"><Sparkles size={15}/></div><div><strong>Aura is here</strong><span>Career co-pilot · 2 new insights</span></div></div><div className="aura-message">You’re on a <b>7-day streak</b>, Aarav. I’ve found an opportunity that fits your current roadmap perfectly.</div><div className="nudge"><Zap size={14}/><p><b>New match</b><br/>Google AI Build Challenge · 5 days left</p></div><button className="ghost-button" style={{width:'100%',justifyContent:'center', marginTop:13}} onClick={onAura}>Open Aura’s plan <ArrowUpRight size={13}/></button></section><LearningHub/><section className="panel"><div className="panel-header"><div><div className="panel-title">Opportunities for you</div><div className="panel-subtitle">Curated from your goals</div></div><button className="link-button" onClick={()=>{}}>See all <ChevronRight size={12} style={{verticalAlign:'-2px'}}/></button></div><div className="opportunity-list">{opportunities.slice(0,3).map(item=><div className="opportunity" key={item.id}><div className="org-logo" style={{background:`${item.color}20`, color:item.color}}>{item.letters}</div><div className="opportunity-copy"><strong>{item.title}</strong><span>{item.org} · {item.mode}</span></div><div className="deadline">{item.deadline}</div></div>)}</div></section></div></div></>;
}

function App() {
  const [active, setActive] = useState('overview');
  const [auraOpen, setAuraOpen] = useState(false);
  const [milestones, setMilestones] = useStoredState('careeros-milestones', initialMilestones);
  const [projects, setProjects] = useStoredState('careeros-projects', starterProjects);
  const [bookmarked, setBookmarked] = useStoredState('careeros-bookmarks', [1]);
  const [applied, setApplied] = useStoredState('careeros-applied', [2]);
  const content = useMemo(() => {
    if (active === 'overview') return <Overview milestones={milestones} setMilestones={setMilestones} onAura={()=>setAuraOpen(true)}/>;
    if (active === 'roadmap') return <RoadmapView milestones={milestones} setMilestones={setMilestones}/>;
    if (active === 'paths') return <><div className="page-title"><div><h1>Career paths</h1><p>See where your curiosity could take you.</p></div></div><CareerPaths/><div style={{marginTop:14}}><LearningHub/></div></>;
    if (active === 'learning') return <><div className="page-title"><div><h1>Learning hub</h1><p>Build skills that compound over time.</p></div><button className="primary-button"><BookOpen size={14}/> Browse modules</button></div><LearningHub/><div style={{marginTop:14}}><CareerPaths/></div></>;
    if (active === 'projects') return <ProjectsView projects={projects} setProjects={setProjects}/>;
    if (active === 'opportunities') return <OpportunitiesView bookmarked={bookmarked} setBookmarked={setBookmarked} applied={applied} setApplied={setApplied}/>;
    if (active === 'applications') return <ApplicationsView applied={applied} bookmarked={bookmarked}/>;
    return <Overview milestones={milestones} setMilestones={setMilestones} onAura={()=>setAuraOpen(true)}/>;
  }, [active, milestones, projects, bookmarked, applied]);
  return <div className="app-shell"><Sidebar active={active} setActive={setActive} onAura={()=>setAuraOpen(true)}/><main className="main"><Topbar onAura={()=>setAuraOpen(true)}/>{content}</main>{auraOpen && <AuraDrawer close={()=>setAuraOpen(false)} projects={projects} addProject={setProjects}/>}</div>;
}

createRoot(document.getElementById('root')).render(<App />);
