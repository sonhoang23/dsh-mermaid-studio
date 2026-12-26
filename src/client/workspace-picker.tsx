import {useEffect,useRef,useState} from 'react'
import type {BetterSidebarService} from 'dsh-better-sidebar'
import {workspaceRoot,workspaceEntries,saveWorkspaceCopy} from './workspace-fs'
import type {Scope,WorkspaceEntry} from './workspace-fs'
import {diagramFilename,pathKey} from '../core/workspace-navigation'
import {translate} from './studio-preferences'
import type {Locale} from './studio-preferences'
export interface WorkspaceContext {service:BetterSidebarService;scope:Scope;open:(path:string)=>void;newDiagram?:(kind:string)=>void}
export function WorkspacePicker({context,mode,source,filename,busy,onClose,currentPath,recent=[],locale='en'}:{context:WorkspaceContext;mode:'open'|'save';source:string;filename:string;busy:boolean;onClose:()=>void;currentPath?:string;recent?:string[];locale?:Locale}){
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const {service,scope}=context
  const [folders,setFolders]=useState<string[]>([]),[entries,setEntries]=useState<WorkspaceEntry[]>([]),[truncated,setTruncated]=useState(false)
  const [loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[error,setError]=useState(''),[created,setCreated]=useState('')
  const [name,setName]=useState(()=>filename.replace(/\.(?:mmd|mermaid|md|markdown)$/i,'')+(currentPath?'-copy':'')+'.mmd'),[filter,setFilter]=useState('')
  const [retry,setRetry]=useState(0),pending=useRef(false),alive=useRef(true),filterInput=useRef<HTMLInputElement>(null)
  const folder=folders.at(-1)
  useEffect(()=>{alive.current=true;filterInput.current?.focus({preventScroll:true});return()=>{alive.current=false}},[])
  useEffect(()=>{
    const controller=new AbortController();setLoading(true);setError('');setEntries([]);setTruncated(false)
    const run=async()=>{
      const parent=folder??await workspaceRoot(service,scope,controller.signal)
      if(controller.signal.aborted)return
      if(!folder){
        const chain=[parent]
        if(mode==='save'&&currentPath&&pathKey(currentPath).startsWith(pathKey(parent)+'/')){
          const parts=currentPath.replace(/\\/g,'/').split('/'),base=parent.replace(/\\/g,'/').replace(/\/+$/,'').split('/').length
          for(const part of parts.slice(base,-1)){const listing=await workspaceEntries(service,scope,chain.at(-1)!,controller.signal);const child=listing.entries.find(e=>e.isDir&&e.name===part);if(!child){chain.splice(1);break}chain.push(child.path)}
        }
        if(!controller.signal.aborted)setFolders(chain);return
      }
      const result=await workspaceEntries(service,scope,parent,controller.signal)
      if(!controller.signal.aborted){setEntries(result.entries);setTruncated(result.truncated);setLoading(false)}
    }
    void run().catch(err=>{if(!controller.signal.aborted){setError(String(err instanceof Error?err.message:err));setLoading(false)}})
    return()=>controller.abort()
  },[service,scope.sessionId,scope.cwd,folder,retry])
  async function save(openAfter=false){
    if(!folder||busy||loading||pending.current||created)return
    const captured=source
    try{diagramFilename(name)}catch(err){setError(String(err instanceof Error?err.message:err));return}
    if(!window.confirm('Create a new file in '+folder+' named '+name+'? Existing files will not be overwritten.'))return
    pending.current=true;setSaving(true);setError('')
    try{const root=await workspaceRoot(service,scope);if(pathKey(root)!==pathKey(folders[0]))throw Error('Workspace root changed. Close and reopen the picker.');for(let i=1;i<folders.length;i++){const listing=await workspaceEntries(service,scope,folders[i-1]);if(!listing.entries.some(e=>e.isDir&&pathKey(e.path)===pathKey(folders[i])))throw Error('Selected folder changed. Close and reopen the picker.')}const path=await saveWorkspaceCopy(service,scope,folder,name,captured);if(alive.current){setCreated(path);if(openAfter){context.open(path);onClose()}}}
    catch(err){if(alive.current){setError(String(err instanceof Error?err.message:err))}}
    finally{pending.current=false;if(alive.current)setSaving(false)}
  }
  return <section tabIndex={-1} className="mg-candidate mg-workspace-picker" aria-label={t(mode==='open'?'Open from Workspace':'Save to Workspace')} onKeyDown={e=>{if(e.key==='Escape'&&!saving){e.stopPropagation();onClose()}}}>
    <div className="mg-panel-heading"><strong>{t(mode==='open'?'Open from Workspace':'Save to Workspace')}</strong><button type="button" disabled={saving} onClick={onClose}>{t('Close workspace picker')}</button></div>
    <p className="mg-muted">{locale==='vi'?'Chỉ trong phiên hiện tại. ':'Current session only. '}{mode==='save'?(locale==='vi'?'Tạo tệp mới; bản nháp hiện tại vẫn mở.':'Creates a new file; your current draft stays open.'):(locale==='vi'?'Mở tệp trong một tab Studio riêng.':'Open a file in a separate Studio tab.')}</p>
    <div className="mg-actions"><button type="button" disabled={saving||folders.length<2} onClick={()=>{setFolders(v=>v.slice(0,-1));setFilter('');setCreated('')}}>{t('Up folder')}</button><button type="button" disabled={saving||loading} onClick={()=>setRetry(v=>v+1)}>{t('Refresh files')}</button></div>
    <small className="mg-workspace-path" title={folder}>{folder??t('Resolving workspace…')}</small>
    {error&&<p role="alert">{error}</p>}
    {loading&&<p role="status">{t('Loading files…')}</p>}
    {truncated&&<p role="status">{locale==='vi'?'Danh sách bị giới hạn. Dùng bảng Tệp để xem thêm.':'Listing is limited. Use the Files panel for additional entries.'}</p>}
    {mode==='open'&&recent.length>0&&<div className="mg-recent-files"><strong>{t('Recent in this Studio')}</strong>{recent.map(path=><button key={path} type="button" disabled={busy||loading} onClick={async()=>{try{const root=await workspaceRoot(service,scope);if(!pathKey(path).startsWith(pathKey(root)+'/'))throw Error('Recent file is outside current workspace.');const parts=path.replace(/\\/g,'/').split('/').slice(root.replace(/\\/g,'/').replace(/\/+$/,'').split('/').length);let parent=root;for(let i=0;i<parts.length;i++){const listing=await workspaceEntries(service,scope,parent);const entry=listing.entries.find(e=>e.name===parts[i]&&e.isDir===(i<parts.length-1));if(!entry)throw Error('Recent file is no longer available.');parent=entry.path}if(alive.current){context.open(parent);onClose()}}catch(err){if(alive.current)setError(String(err instanceof Error?err.message:err))}}}>{path.split(/[\\/]/).pop()}</button>)}</div>}
    <label>{t('Filter files')}<input ref={filterInput} value={filter} onChange={e=>setFilter(e.target.value)} placeholder={t('Name')}/></label>
    <div className="mg-workspace-entries">{entries.filter(e=>(mode==='open'||e.isDir)&&e.name.toLowerCase().includes(filter.toLowerCase())).map(e=><button type="button" key={e.path} disabled={saving||busy} onClick={()=>{if(e.isDir){setFolders(v=>[...v,e.path]);setFilter('');setCreated('')}else{context.open(e.path);onClose()}}}>{e.isDir?(locale==='vi'?'Thư mục · ':'Folder · '):(locale==='vi'?'Tệp · ':'File · ')}{e.name}</button>)}</div>
    {mode==='save'&&<><label>{t('New filename')}<input value={name} disabled={saving||!!created} maxLength={120} onChange={e=>setName(e.target.value)}/></label><button type="button" disabled={saving||busy||loading||!folder||!!created} onClick={()=>void save()}>{t(saving?'Creating file…':'Create and save copy')}</button><button type="button" disabled={saving||busy||loading||!folder||!!created} onClick={()=>void save(true)}>{t('Save and open')}</button></>}
    {created&&<div role="status">{t('Saved new file:')} {created}<button type="button" onClick={()=>{context.open(created);onClose()}}>{t('Open saved copy')}</button></div>}
  </section>
}
