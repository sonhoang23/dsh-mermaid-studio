import { useEffect,useRef,useState } from 'react'
import {MAX_SOURCE_BYTES} from '../core/workspace'
import { lineRange } from '../core/editor-helpers'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
export interface LineRequest {line:number;request:number}
export function SourceEditor({source,onChange,readOnly,jump,locale='en'}:{source:string;onChange:(source:string)=>void;readOnly:boolean;jump?:LineRequest;locale?:Locale}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const area=useRef<HTMLTextAreaElement>(null),gutter=useRef<HTMLDivElement>(null)
  const [line,setLine]=useState(''),[cursor,setCursor]=useState(1)
  const count=source.split('\n').length
  const navigate=(number:number)=>{
    const range=lineRange(source,number),el=area.current
    if(!range||!el)return
    el.focus();el.setSelectionRange(range.start,range.end)
    const height=parseFloat(getComputedStyle(el).lineHeight)||20.8
    el.scrollTop=Math.max(0,(number-1)*height-el.clientHeight/2)
    if(gutter.current)gutter.current.scrollTop=el.scrollTop
    setCursor(number)
  }
  useEffect(()=>{if(jump)navigate(jump.line)},[jump])
  const updateCursor=()=>{
    if(area.current)setCursor(source.slice(0,area.current.selectionStart).split('\n').length)
  }
  return <div className="mg-source-editor">
    <div className="mg-source-toolbar">
      <span className="mg-muted">{t('Line')} {Math.min(cursor,count)} / {count} · {source.length} {t('characters')}</span>
      <form className="mg-inline" onSubmit={e=>{e.preventDefault();navigate(Number(line))}}>
        <label className="mg-inline">{t('Go to')} <input aria-label={t('Go to line')} type="number" min={1} max={count} value={line} onChange={e=>setLine(e.target.value)} placeholder={t('Line')}/></label>
        <button type="submit" disabled={!lineRange(source,Number(line))}>{t('Go')}</button>
      </form>
    </div>
    <div className="mg-source-area">
      {count<=5000&&<div className="mg-line-gutter" ref={gutter} aria-hidden="true"><pre>{Array.from({length:count},(_,i)=>i+1).join('\n')}</pre></div>}
      <textarea ref={area} className="mg-source" aria-label="Mermaid source" spellCheck={false} maxLength={MAX_SOURCE_BYTES} wrap="off" readOnly={readOnly} value={source}
        onChange={e=>onChange(e.target.value)} onSelect={updateCursor} onScroll={e=>{if(gutter.current)gutter.current.scrollTop=e.currentTarget.scrollTop}}/>
    </div>
  </div>
}
