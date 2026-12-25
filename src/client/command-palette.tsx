import {useEffect,useRef,useState} from 'react'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
export interface Command {id:string;label:string;keywords?:string;disabled?:boolean;run:()=>void}
export function CommandPalette({commands,onClose,locale='en'}:{commands:Command[];onClose:(cancelled?:boolean)=>void;locale?:Locale}){
  const [query,setQuery]=useState(''),[index,setIndex]=useState(0)
  const input=useRef<HTMLInputElement>(null),list=useRef<HTMLDivElement>(null)
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const results=commands.filter(c=>!c.disabled&&query.trim().toLowerCase().split(/\s+/).every(word=>(c.label+' '+(c.keywords??'')).toLowerCase().includes(word)))
  const activeIndex=results.length?Math.min(index,results.length-1):-1
  useEffect(()=>{input.current?.focus()},[])
  useEffect(()=>{
    if(activeIndex>=0)list.current?.querySelector<HTMLButtonElement>('[data-active="true"]')?.scrollIntoView({block:'nearest'})
  },[activeIndex])
  const run=(c:Command)=>{onClose(false);c.run()}
  return <section className="mg-candidate mg-command-palette" aria-label={t('Command palette')} onKeyDown={e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();onClose(true)}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setIndex(i=>results.length?Math.max(0,Math.min(results.length-1,(i>=results.length?results.length-1:i)+(e.key==='ArrowDown'?1:-1))):0)}
    if(e.key==='Home'&&results.length){e.preventDefault();setIndex(0)}
    if(e.key==='End'&&results.length){e.preventDefault();setIndex(results.length-1)}
    if(e.key==='Enter'&&e.target===input.current&&activeIndex>=0&&results[activeIndex]){e.preventDefault();run(results[activeIndex])}
  }}><div className="mg-panel-heading"><strong>{t('Commands')}</strong><button type="button" onClick={()=>onClose(true)}>{t('Close commands')}</button></div>
    <label>{t('Search commands')}<input ref={input} value={query} onChange={e=>{setQuery(e.target.value);setIndex(0)}} placeholder={t('Type a command')}/></label>
    <div className="mg-command-results" ref={list}>{results.map((c,i)=><button type="button" key={c.id} data-active={i===activeIndex} aria-current={i===activeIndex?'true':undefined} onClick={()=>run(c)}>{c.label}</button>)}</div>
    {!results.length&&<p role="status">{t('No matching commands.')}</p>}
  </section>
}
