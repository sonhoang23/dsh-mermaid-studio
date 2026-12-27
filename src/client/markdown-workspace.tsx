import {useEffect,useMemo,useState} from 'react'
import type {BetterSidebarService} from 'dsh-better-sidebar'
import {workspaceTextAccess} from './workspace-fs'
import type {Scope} from './workspace-fs'
import {indexMermaidFences} from '../core/markdown-fences'
import type {Snapshot} from '../core/workspace'
import {bindMarkdownFence} from '../core/markdown-workspace'
import {Studio} from './studio'
import {translate} from './studio-preferences'
import {useStudioPreference} from './studio-settings-store'
import type {WorkspaceContext} from './workspace-picker'
import styles from './studio.css'
export function MarkdownWorkspace({path,scope,service,context}:{path:string;scope:Scope;service:BetterSidebarService;context:WorkspaceContext}){
  const [locale]=useStudioPreference('locale')
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const file=useMemo(()=>workspaceTextAccess(service,scope,path),[service,scope.sessionId,scope.cwd,path])
  const [loaded,setLoaded]=useState<Snapshot>(),[error,setError]=useState(''),[selected,setSelected]=useState<string>(),[attempt,setAttempt]=useState(0)
  useEffect(()=>{const controller=new AbortController();setLoaded(undefined);setError('');setSelected(undefined)
    void file.read(controller.signal).then(s=>{if(!controller.signal.aborted){indexMermaidFences(s.content);setLoaded(s)}},err=>{if(!controller.signal.aborted)setError(String(err instanceof Error?err.message:err))}).catch(err=>{if(!controller.signal.aborted)setError(String(err instanceof Error?err.message:err))})
    return()=>controller.abort()
  },[file,attempt])
  const binding=useMemo(()=>loaded&&selected?bindMarkdownFence(file,loaded,selected):undefined,[file,loaded,selected])
  if(binding)return <Studio workspace={{path,access:binding.access,initial:binding.initial,diagramName:(path.split(/[\\/]/).pop()??'diagram.md').replace(/\.(md|markdown)$/i,'')+'-line-'+binding.openingLine+'.mmd',markdown:true}} workspaceContext={context} onChooseFence={()=>{setSelected(undefined);setAttempt(a=>a+1)}}/>
  return <section className="dsh-mermaid-studio" style={{padding:12,overflow:'auto'}} aria-label={t('Select Mermaid block')}><style>{styles}</style><h3>{t('Mermaid blocks')} · {path.split(/[\\/]/).pop()}</h3>
    <p>Select one top-level Mermaid block. Save changes only its body; any external document change requires reopening. The normal Markdown viewer is unchanged.</p>
    {error?<div role="alert">{error} <button type="button" onClick={()=>setAttempt(a=>a+1)}>{t('Retry')}</button></div>:!loaded?<p role="status">{t('Reading Markdown…')}</p>:indexMermaidFences(loaded.content).length===0?<p>{t('No supported Mermaid blocks found.')}</p>:indexMermaidFences(loaded.content).map(f=><button type="button" key={f.id} onClick={()=>setSelected(f.id)}>{t('Edit Mermaid block at line')} {f.openingLine} · {f.source.trim().split(/\r?\n/)[0]?.slice(0,80)||t('Empty')}</button>)}
  </section>
}
