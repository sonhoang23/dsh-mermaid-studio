import { useEffect,useMemo,useState } from 'react'
import type { BetterSidebarService, FileViewerProps } from 'dsh-better-sidebar'
import type { Snapshot, WorkspaceAccess } from '../core/workspace'
import { workspaceAccess } from './workspace-fs'
import type { Scope } from './workspace-fs'
import { Studio } from './studio'
import { translate } from './studio-preferences'
import { useStudioPreference } from './studio-settings-store'
import type {WorkspaceContext} from './workspace-picker'
export type Toolbar=Pick<FileViewerProps,'onToolbarState'|'onToolbarControls'|'visible'>
export interface WorkspaceBinding {path:string;access:WorkspaceAccess;initial:Snapshot;diagramName?:string;markdown?:boolean}
export function WorkspaceStudio({path,scope,service,context,...toolbar}:{path:string;scope:Scope;service:BetterSidebarService;context?:WorkspaceContext}&Toolbar){
  const [locale]=useStudioPreference('locale')
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const access=useMemo(()=>workspaceAccess(service,scope,path),[service,scope.sessionId,scope.cwd,path])
  const [loaded,setLoaded]=useState<{access:WorkspaceAccess;snapshot:Snapshot}|null>(null)
  const [failure,setFailure]=useState<{access:WorkspaceAccess;message:string}|null>(null)
  const [attempt,setAttempt]=useState(0)
  useEffect(()=>{
    const controller=new AbortController()
    setLoaded(null);setFailure(null)
    void access.read(controller.signal).then(snapshot=>{
      if(!controller.signal.aborted)setLoaded({access,snapshot})
    },err=>{if(!controller.signal.aborted)setFailure({access,message:String(err instanceof Error?err.message:err)})})
    return ()=>controller.abort()
  },[access,attempt])
  if(failure?.access===access)return <div role="alert" style={{padding:12}}>{t('Cannot open Mermaid file:')} {failure.message} <button type="button" onClick={()=>setAttempt(a=>a+1)}>{t('Retry')}</button></div>
  if(!loaded||loaded.access!==access)return <p role="status">{t('Opening Mermaid file…')}</p>
  return <Studio key={scope.sessionId+':'+(scope.cwd??'')+':'+path} workspace={{path,access,initial:loaded.snapshot}} workspaceContext={context} {...toolbar}/>
}
