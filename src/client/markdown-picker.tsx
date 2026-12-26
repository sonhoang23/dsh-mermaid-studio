import {useEffect,useRef,useState} from 'react'
import {indexMermaidFences,replaceMermaidFence} from '../core/markdown-fences'
import type {MermaidFence} from '../core/markdown-fences'
import type {Snapshot} from '../core/workspace'
import {MAX_SOURCE_BYTES} from '../core/workspace'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
export interface MarkdownBinding{filename:string;original:Snapshot;fenceId:string}
export function MarkdownPicker({busy,onClose,onOpen,initialFile,locale='en'}:{initialFile?:File;busy:boolean;onClose:()=>void;onOpen:(source:string,binding:MarkdownBinding)=>void;locale?:Locale}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const [file,setFile]=useState<{filename:string;original:Snapshot;fences:MermaidFence[]}>(),[error,setError]=useState('')
  const readId=useRef(0),fileInput=useRef<HTMLInputElement>(null),panel=useRef<HTMLElement>(null)
  useEffect(()=>{if(busy)panel.current?.focus({preventScroll:true});else fileInput.current?.focus({preventScroll:true})},[busy])
  useEffect(()=>()=>{readId.current++},[])
  async function load(selected:File){const id=++readId.current;setFile(undefined);setError('');if(selected.size>MAX_SOURCE_BYTES){setError(t('File exceeds 100 KB.'));return}try{const content=await selected.text(),fences=indexMermaidFences(content);if(id===readId.current)setFile({filename:selected.name,original:{content,mtimeMs:selected.lastModified},fences})}catch(err){if(id===readId.current)setError(String(err instanceof Error?err.message:err))}}
  useEffect(()=>{if(initialFile)void load(initialFile)},[initialFile])
  return <section ref={panel} tabIndex={-1} className="mg-candidate" aria-label={t('Import Markdown')}>
    <div className="mg-panel-heading"><strong>{t('Import Markdown')}</strong><button type="button" onClick={onClose}>{t('Cancel Markdown import')}</button></div>
    <p>{locale==='vi'?'Mở một khối Mermaid cấp cao nhất trong trình chỉnh sửa độc lập. Xuất bản sao Markdown đã cập nhật; tệp gốc không bị ghi đè. Tài liệu có khối Markdown lồng nhau hoặc HTML không rõ ràng sẽ bị từ chối.':'Open one top-level Mermaid fence in the standalone editor. Export an updated Markdown copy; the original file is never written. Documents containing ambiguous Markdown containers or HTML are refused.'}</p>
    <label>{t('Markdown file')}<input ref={fileInput} type="file" accept=".md,.markdown,text/markdown" disabled={busy} onChange={e=>{
      const selected=e.target.files?.[0]
      if(selected)void load(selected)
    }}/></label>
    {error&&<p role="alert">{error}</p>}
    {file&&(!file.fences.length?<p role="status">{t('No supported Mermaid fences.')}</p>:file.fences.map(fence=><button type="button" key={fence.id} disabled={busy} onClick={()=>onOpen(fence.source,{filename:file.filename,original:file.original,fenceId:fence.id})}>{t('Open fence at line')} {fence.openingLine}</button>))}
  </section>
}
export function exportMarkdown(binding:MarkdownBinding,draft:string):string{return replaceMermaidFence(binding.original,binding.original,binding.fenceId,draft)}
