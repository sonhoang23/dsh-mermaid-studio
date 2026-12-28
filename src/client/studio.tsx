import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import flowStyles from '@xyflow/react/dist/style.css'
import styles from './studio.css'
import {DiagramFamilies} from './diagram-families'
import {FAMILIES,familyByKind} from '../core/diagram-families'
import {StyleStudio} from './style-studio'
import {workflowDesignTemplate} from '../core/design-templates'
import {diagramBody,readDesign,withDesign,designAfterGraphWrite,hasDesign} from '../core/diagram-design'
import type {DiagramDesign} from '../core/diagram-design'
import type {PortEdit} from '../core/connection-ports'
import type {Positions} from '../core/ir-types'
import {renderFlowchartPreview} from '../core/flowchart-preview'
import {sanitizeStaticSvg} from './svg-safety'
import {splitStyle,withStyle} from '../core/diagram-style'
import {StructuredEditorShell} from './structured-editor-shell'
import { Canvas } from './canvas'
import { SequenceEditor } from './sequence-editor'
import { RecordEditor } from './record-editor'
import { StateEditor } from './state-editor'
import { MindmapEditor } from './mindmap-editor'
import { PlanningEditor } from './planning-editor'
import { LayoutDiagramEditor } from './layout-diagram-editor'
import { ChartEditor } from './chart-editor'
import { StoryEditor } from './story-editor'
import { DataDiagramEditor } from './data-diagram-editor'
import { SystemDiagramEditor } from './system-diagram-editor'
import { BetaEditor } from './beta-editor'
import { analyzeDiagram } from '../core/diagram-inspection'
import { CandidateEditor } from './candidate-editor'
import {useCompactPane} from './compact-pane'
import {recentScope,rememberRecent} from './workspace-recent'
import {CommandPalette} from './command-palette'
import type {Command} from './command-palette'
import {WorkspacePicker} from './workspace-picker'
import type {WorkspaceContext} from './workspace-picker'
import {MarkdownPicker,exportMarkdown} from './markdown-picker'
import type {MarkdownBinding} from './markdown-picker'
import {createBackup,readBackup,MAX_BACKUP_BYTES} from '../core/draft-backup'
import {translate} from './studio-preferences'
import {useStudioPreference,resetStudioPreferences,preferencesStorageFailed} from './studio-settings-store'
import type {Locale,Theme} from './studio-preferences'
import { WorkspaceConflictEditor } from './workspace-conflict-editor'
import {prepareConflict,resolveConflict,sameSnapshot} from '../core/workspace-conflict'
import type {ConflictReview} from '../core/workspace-conflict'
import { candidateSource } from '../core/diagram-candidate'
import type { DraftScope, ReviewedCandidate } from '../core/diagram-candidate'
import type { DiagramIR } from '../core/diagram-registry'
import { SourceEditor } from './source-editor'
import type { LineRequest } from './source-editor'
import { markdownFence, diagnosticLine } from '../core/editor-helpers'
import { svgToPng } from './png-export'
import { DIAGRAMS, DEFAULT_TEMPLATE, readDiagram, writeDiagram } from '../core/diagram-registry'
import { render, validate } from './renderer'
import { emptyLayoutHistory, placeNode } from '../core/layout-memory'
import { embeddedLayoutIdentity, restoreEmbeddedLayout, writeEmbeddedLayout } from '../core/layout-codec'
import type { NodePlacement } from '../core/layout-memory'
import { saveWorkspace, validMtime, ensureTextSize } from '../core/workspace'
import type { WorkspaceBinding, Toolbar } from './workspace-studio'

const SAMPLE = DEFAULT_TEMPLATE.source
let studioSequence=0
type Mode = 'Visual' | 'Source' | 'Split' | 'Preview'
type History = { past: string[]; current: string; future: string[] }
function download(name: string, data: string|Blob, type: string) {
  const url = URL.createObjectURL(data instanceof Blob?data:new Blob([data], {type}))
  const a = document.createElement('a'); a.href=url; a.download=name; a.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function Preview({ svg,layoutChoice,onLayoutChoice,locale='en' }: {svg:string;layoutChoice?:'studio'|'mermaid';onLayoutChoice?:(v:'studio'|'mermaid')=>void;locale?:Locale}) {
  const [rendered,setRendered]=useState<{svg:string;url:string}>({svg:'',url:''})
  const [zoom,setZoom]=useState(1)
  useEffect(() => {setZoom(1)},[svg])
  useEffect(() => {
    if (!svg) {setRendered({svg:'',url:''});return}
    const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))
    setRendered({svg,url:u})
  },[svg])
  useEffect(()=>()=>{if(rendered.url)URL.revokeObjectURL(rendered.url)},[rendered.url])
  const url=rendered.url
  return <div className="mg-preview" data-preview-layout={layoutChoice}>
    {layoutChoice&&<div className="mg-preview-layout" aria-label={translate(locale,'Preview layout')}><button type="button" aria-pressed={layoutChoice==='studio'} onClick={()=>onLayoutChoice?.('studio')}>{translate(locale,'Studio layout')}</button><button type="button" aria-pressed={layoutChoice==='mermaid'} onClick={()=>onLayoutChoice?.('mermaid')}>{translate(locale,'Mermaid auto layout')}</button></div>}
    {url&&<div className="mg-preview-controls" aria-label={translate(locale,'Preview controls')}>
      <button type="button" aria-label={translate(locale,'Preview zoom out')} disabled={zoom<=1} onClick={()=>setZoom(v=>Math.max(1,v-.5))}>−</button>
      <button type="button" onClick={()=>setZoom(1)}>{translate(locale,'Fit preview')}</button>
      <span aria-live="polite">{Math.round(zoom*100)}%</span>
      <button type="button" aria-label={translate(locale,'Preview zoom in')} disabled={zoom>=4} onClick={()=>setZoom(v=>Math.min(4,v+.5))}>+</button>
    </div>}
    <div className={'mg-preview-scroll'+(zoom>1?' mg-preview-zoomed':'')}>{url?<img src={url} data-svg-ready={rendered.svg===svg?'true':'false'} alt={translate(locale,'Mermaid diagram preview')} style={zoom>1?{width:zoom*100+'%',maxWidth:'none',maxHeight:'none'}:undefined}/>:<span className="mg-muted">{translate(locale,'No valid preview yet.')}</span>}</div>
  </div>
}
export function Studio({workspace,workspaceContext,onChooseFence,visible,onToolbarState,onToolbarControls,initialFamily}: {workspace?:WorkspaceBinding;workspaceContext?:WorkspaceContext;onChooseFence?:()=>void;initialFamily?:string}&Toolbar={}) {
  const seed=familyByKind(initialFamily)
  const initial=workspace?.initial.content??seed?.template.source??SAMPLE
  const initialName=workspace?.diagramName??workspace?.path.split(/[\\/]/).pop()??(seed?seed.template.id+'.mmd':'diagram.mmd')
  const access=workspace?.access
  const baseline=useRef(workspace?.initial)
  const [saved,setSaved]=useState(initial)
  const [fileState,setFileState]=useState<'idle'|'saving'|'saved'|'failed'>('idle')
  const filePending=useRef(false)
  const [reloading,setReloading]=useState(false)
  const [fileStatus,setFileStatus]=useState('')
  const [layoutChanged,setLayoutChanged]=useState(false)
  const [layoutRevision,setLayoutRevision]=useState(0)
  const layoutVersion=useRef(0)
  const bumpLayout=()=>{layoutVersion.current++;setLayoutRevision(layoutVersion.current)}
  const [previewLayout,setPreviewLayout]=useState<'studio'|'mermaid'>('studio')
  const [baselineTime,setBaselineTime]=useState(workspace?.initial.mtimeMs)
  const [mode,setMode]=useState<Mode>('Visual')
  const [focusCanvas,setFocusCanvas]=useStudioPreference('focusCanvas')
  const [expanded,setExpanded]=useState(false)
  const {ref:studioRef,compact,autoCompact}=useCompactPane(focusCanvas||expanded)
  const [actionsOpen,setActionsOpen]=useState(false)
  const [workspacePicker,setWorkspacePicker]=useState<'open'|'save'>()
  const [commandsOpen,setCommandsOpen]=useState(false)
  const canvasCommands=useRef<Command[]>([])
  const [favorites,setFavorites]=useStudioPreference('favorites')
  const [favoriteOnly,setFavoriteOnly]=useState(false)
  const [markdownFile,setMarkdownFile]=useState<File>()
  const [templateQuery,setTemplateQuery]=useState('')
  const templateSearch=useRef<HTMLInputElement>(null)
  const [exportOpen,setExportOpen]=useState(false)
  const [recentState,setRecentState]=useState<{key:string;paths:string[]}>({key:'',paths:[]})
  const recentKey=workspaceContext?recentScope(workspaceContext.scope):''
  const recent=recentState.key===recentKey?recentState.paths:[]
  const [splitPane,setSplitPane]=useState<'visual'|'source'>('visual')
  useEffect(()=>{setActionsOpen(false)},[compact])
  const [locale,setLocale]=useStudioPreference('locale')
  const [theme,setTheme]=useStudioPreference('theme')
  const t=(key:Parameters<typeof translate>[1])=>translate(locale,key)
  const [history,setHistory]=useState<History>({past:[],current:initial,future:[]})
  const source=history.current
  const sourceRef=useRef(source); sourceRef.current=source
  const [filename,setFilename]=useState(initialName)
  const [preview,setPreview]=useState<{source:string;svg:string;error:string}>({source:'',svg:'',error:''})
  const [issue,setIssue]=useState('')
  const [exportStatus,setExportStatus]=useState('')
  const [exportBusy,setExportBusy]=useState(false)
  const [jump,setJump]=useState<LineRequest>()
  const [busy,setBusy]=useState(false)
  const [templatesOpen,setTemplatesOpen]=useState(false)
  const [familiesOpen,setFamiliesOpen]=useState(false)
  const [styleOpen,setStyleOpen]=useState(false)
  const familiesTrigger=useRef<HTMLButtonElement>(null)
  const closeFamilies=()=>{setFamiliesOpen(false);requestAnimationFrame(()=>familiesTrigger.current?.focus())}
  const [markdownOpen,setMarkdownOpen]=useState(false)
  const [markdownBinding,setMarkdownBinding]=useState<MarkdownBinding>()
  const backupInput=useRef<HTMLInputElement>(null)
  const [inspectionOpen,setInspectionOpen]=useState(false)
  const [canvasOverlayReset,setCanvasOverlayReset]=useState(0)
  const inspectionClose=useRef<HTMLButtonElement>(null)
  const [candidateBase,setCandidateBase]=useState<DraftScope>()
  const [conflictReview,setConflictReview]=useState<ConflictReview>()
  useEffect(()=>{if(templatesOpen)templateSearch.current?.focus({preventScroll:true})},[templatesOpen])
  useEffect(()=>{if(inspectionOpen)inspectionClose.current?.focus({preventScroll:true})},[inspectionOpen])
  const inspection=useMemo(()=>inspectionOpen?analyzeDiagram(source):null,[source,inspectionOpen])
  const input=useRef<HTMLInputElement>(null)
  const memory=useRef(restoreEmbeddedLayout(initial))
  const layoutIdentity=useRef(embeddedLayoutIdentity(initial))
  const currentLayoutIdentity=embeddedLayoutIdentity(source)
  if(layoutIdentity.current!==currentLayoutIdentity){layoutIdentity.current=currentLayoutIdentity;memory.current=restoreEmbeddedLayout(source)}
  let advancedLayout=false
  try{advancedLayout=hasDesign(readDesign(source))||!!currentLayoutIdentity}catch{/* invalid metadata remains source-only */}
  const persistLayout=Boolean(workspace&&!workspace.markdown)||advancedLayout
  const layoutHistory=useRef(emptyLayoutHistory())
  const [documentKey,setDocumentKey]=useState(0)
  const [studioScope]=useState(()=>String(++studioSequence))
  const mutationPending=useRef(false)
  const revision=useRef(0)
  const savedSource=useRef(initial)
  const scope=():DraftScope=>({documentId:studioScope+':'+documentKey,revision:revision.current,source:sourceRef.current})
  // For bound files the authoritative saved text is the disk baseline.
  const dirty=source!==(workspace?baseline.current?.content:saved)
  const fileBusy=fileState==='saving'||reloading
  const saveBlock=workspace?fileBusy?'File operation in progress':busy?'Applying diagram edit':!validMtime(baselineTime)?'File revision unavailable · Reload or Save As':!dirty?layoutChanged?'Layout only · Export layout JSON':'Source unchanged · Apply edits first':undefined:undefined
  const saveLabel=workspace?t(saveBlock??'Unsaved source · Ready to save'):''
  const saveDisabled=Boolean(saveBlock)
  // Style-only changes must not rebuild the graph or reset its live positions.
  let adapterSource=source
  try{adapterSource=diagramBody(source)}catch{/* malformed metadata remains source-only */}
  const flow=useMemo(()=>readDiagram(adapterSource),[adapterSource])
  const commit=(next:string) => {
    if(filePending.current)return
    if(next===sourceRef.current)return
    try{ensureTextSize(next)}catch(err){setIssue(String(err instanceof Error?err.message:err));return}
    sourceRef.current=next;revision.current++;layoutHistory.current=emptyLayoutHistory()
    setHistory(h=>({past:[...h.past,h.current].slice(-100),current:next,future:[]}))
    setIssue('');setExportStatus('');setJump(undefined)
    setFileStatus('')
    if(access)setFileState('idle')
  }
  const updateLayoutDraft=()=>{
    if(filePending.current||mutationPending.current)return
    setLayoutChanged(true);bumpLayout()
    if(!persistLayout)return
    try{
      const next=writeEmbeddedLayout(sourceRef.current,memory.current)
      if(next===sourceRef.current)return
      layoutIdentity.current=embeddedLayoutIdentity(next)
      sourceRef.current=next;revision.current++
      // Keep Canvas layout undo/redo independent of graph-edit history.
      setHistory(h=>({...h,current:next}))
      setFileStatus('');setIssue('');setExportStatus('');setFileState('idle');setConflictReview(undefined);setCandidateBase(undefined)
    }catch(err){setIssue('Layout not added to file draft: '+String(err instanceof Error?err.message:err))}
  }
  const applyDesign=(design:DiagramDesign,positions?:Positions):boolean=>{
    if(!flow.ok||flow.kind!=='flowchart'||mutationPending.current||filePending.current)return false
    try{
      let next=withDesign(sourceRef.current,design)
      if(positions){
        const placed={direction:flow.ir.direction,positions:{...memory.current.positions,...positions}}
        next=writeEmbeddedLayout(next,placed)
        // Update memory through the embedded identity on the next render.
      }
      ensureTextSize(next);commit(next);return true
    }catch(err){setIssue(String(err instanceof Error?err.message:err));return false}
  }
  const applyCandidate=(candidate:ReviewedCandidate):boolean=>{
    if(filePending.current||mutationPending.current)return false
    try{const next=candidateSource(candidate,scope(),true);commit(next);setCandidateBase(undefined);setMode('Source');focusStudio();return true}
    catch{return false}
  }
  const undo=()=>{if(!mutationPending.current&&!filePending.current){revision.current++;layoutHistory.current=emptyLayoutHistory();setHistory(h=>h.past.length?{past:h.past.slice(0,-1),current:h.past[h.past.length-1],future:[h.current,...h.future]}:h)}}
  const redo=()=>{if(!mutationPending.current&&!filePending.current){revision.current++;layoutHistory.current=emptyLayoutHistory();setHistory(h=>h.future.length?{past:[...h.past,h.current],current:h.future[0],future:h.future.slice(1)}:h)}}
  const openDocument=(next:string,name:string)=>{
    memory.current=restoreEmbeddedLayout(next);layoutIdentity.current=embeddedLayoutIdentity(next);layoutHistory.current=emptyLayoutHistory();setLayoutChanged(false);setDocumentKey(k=>k+1)
    sourceRef.current=next;revision.current++;savedSource.current=next;setSaved(next);setHistory({past:[],current:next,future:[]})
    bumpLayout();setPreviewLayout('studio');closeOverlays();setCommandsOpen(false);setFilename(name);setIssue('');setExportStatus('');setJump(undefined)
  }
  useEffect(()=>{
    if(visible===false)return
    const controller=new AbortController()
    const timer=setTimeout(()=>{
      if(!source.trim()){setPreview({source,svg:'',error:'Empty source'});return}
      void render(source,controller.signal).then(svg=>{if(!controller.signal.aborted)setPreview({source,svg,error:''})},
        err=>{if(!controller.signal.aborted)setPreview({source,svg:'',error:String(err?.message??err)})})
    },250)
    return ()=>{controller.abort();clearTimeout(timer)}
  },[source,visible])
  const canEdit=flow.ok && preview.source===source && !preview.error && Boolean(preview.svg)
  const layoutPreviewAvailable=flow.ok&&flow.kind==='flowchart'&&flow.ir.nodes.length>0
  const studioSvg=useMemo(()=>{
    if(!layoutPreviewAvailable||!flow.ok||flow.kind!=='flowchart'||preview.source!==source||preview.error||!preview.svg)return ''
    try{return sanitizeStaticSvg(renderFlowchartPreview(flow.ir,memory.current,splitStyle(source).style,readDesign(source)))}catch{return ''}
  },[flow,source,preview,layoutRevision,layoutPreviewAvailable])
  const wantsStudio=layoutPreviewAvailable&&previewLayout==='studio'
  const exportSvg=wantsStudio?studioSvg:preview.source===source?preview.svg:''
  const rendererLine=preview.source===source&&preview.error?diagnosticLine(preview.error,adapterSource):null
  const errorLine=rendererLine?rendererLine+source.split(/\r?\n/).length-adapterSource.split(/\r?\n/).length:null
  const baseName=filename.replace(/\.[^.]+$/,'')
  const copy=async(text:string)=>{
    try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable; use MMD or Markdown download.');await navigator.clipboard.writeText(text);setExportStatus('Copied to clipboard.')}
    catch(err){setExportStatus(String(err instanceof Error?err.message:err))}
  }
  const exportPng=async()=>{
    if(exportBusy||!exportSvg)return
    const base=revision.current,layoutBase=layoutVersion.current;setExportBusy(true);setExportStatus('')
    try{const blob=await svgToPng(exportSvg);if(revision.current!==base||layoutVersion.current!==layoutBase){setExportStatus('Draft changed during export. Export again.');return}download(baseName+'.png',blob,'image/png');setExportStatus('PNG created.')}
    catch(err){setExportStatus(String(err instanceof Error?err.message:err))}finally{setExportBusy(false)}
  }
  const mutate=async (ir:DiagramIR,placement?:NodePlacement,ports?:PortEdit,groupPositions?:Positions):Promise<boolean>=>{
    const base=sourceRef.current,baseRevision=revision.current
    if(!canEdit||mutationPending.current||filePending.current)return false
    mutationPending.current=true;setBusy(true);setIssue('')
    try {
      let next=withStyle(writeDiagram(flow.kind,ir),splitStyle(base).style)
      if(flow.kind==='flowchart'&&'direction' in ir){const parsed=readDiagram(next);if(!parsed.ok||parsed.kind!=='flowchart')throw Error('Invalid generated flowchart.');next=withDesign(next,designAfterGraphWrite(readDesign(base),flow.ir,ir,parsed.ir,ports))}
      const positioned=groupPositions&&'direction' in ir?{direction:ir.direction,positions:{...memory.current.positions,...groupPositions}}:placement&&'direction' in ir&&ir.nodes.some(n=>n.id===placement.id)?placeNode(memory.current,ir.direction,placement):undefined
      if(persistLayout&&flow.kind==='flowchart'&&positioned)next=writeEmbeddedLayout(next,positioned)
      ensureTextSize(next);await validate(next)
      if(sourceRef.current!==base||revision.current!==baseRevision||filePending.current)return false
      if(positioned){memory.current=positioned;layoutIdentity.current=embeddedLayoutIdentity(next);setLayoutChanged(true);bumpLayout()}
      commit(next);return true
    }catch(e){setIssue(String(e instanceof Error?e.message:e));return false}
    finally{mutationPending.current=false;setBusy(false)}
  }
  const save=useCallback(async()=>{
    if(!access||!baseline.current||filePending.current||mutationPending.current)return
    if(!validMtime(baseline.current.mtimeMs)){setFileStatus('File revision unavailable. Reload or Save As; export your draft first if needed.');return}
    if(sourceRef.current===baseline.current.content){setFileStatus('No file changes to save. Apply property edits first, or export session-only layout using Layout ↓.');return}
    filePending.current=true;setFileState('saving');setFileStatus('')
    try{
      const next=await saveWorkspace(access,baseline.current,sourceRef.current)
      baseline.current=next;setBaselineTime(next.mtimeMs);savedSource.current=next.content;setSaved(next.content);setConflictReview(undefined)
      setLayoutChanged(false);setFileState('saved');setFileStatus('Saved to workspace.')
    }catch(err){setFileState('failed');setFileStatus(String(err instanceof Error?err.message:err))}
    finally{filePending.current=false}
  },[access])
  const compareDisk=async()=>{
    if(!access||!baseline.current||filePending.current||mutationPending.current)return
    const original=baseline.current,draft=sourceRef.current,baseRevision=revision.current
    filePending.current=true;setReloading(true);setFileStatus('');setConflictReview(undefined)
    try{
      const disk=await access.read()
      if(revision.current!==baseRevision||sourceRef.current!==draft||!baseline.current||!sameSnapshot(original,baseline.current))throw Error('Draft changed during disk comparison.')
      setConflictReview(prepareConflict(original,disk,draft,baseRevision));setCandidateBase(undefined)
    }catch(err){setFileStatus(String(err instanceof Error?err.message:err))}
    finally{filePending.current=false;setReloading(false)}
  }
  const adoptConflict=async(chosen:string):Promise<boolean>=>{
    if(!access||!baseline.current||!conflictReview||filePending.current||mutationPending.current)return false
    filePending.current=true;setReloading(true);setFileStatus('')
    try{
      const disk=await access.read()
      const next=resolveConflict(conflictReview,baseline.current,disk,sourceRef.current,revision.current,chosen,true)
      baseline.current=next.baseline;setBaselineTime(next.baseline.mtimeMs);savedSource.current=next.baseline.content;setSaved(next.baseline.content)
      const previous=sourceRef.current;sourceRef.current=next.draft;revision.current++;layoutHistory.current=emptyLayoutHistory()
      if(previous!==next.draft)setHistory(h=>({past:[...h.past,h.current].slice(-100),current:next.draft,future:[]}))
      setConflictReview(undefined);setCandidateBase(undefined);setIssue('');setExportStatus('');setJump(undefined);setMode('Source');focusStudio()
      setFileState('idle');setFileStatus('Resolved draft adopted. No file was written.');return true
    }catch(err){setFileStatus(String(err instanceof Error?err.message:err));return false}
    finally{filePending.current=false;setReloading(false)}
  }
  const reload=async()=>{
    if(!access||filePending.current||mutationPending.current)return
    if(dirty&&!window.confirm('Discard unsaved changes and reload the workspace file?'))return
    filePending.current=true;setReloading(true);setFileStatus('')
    try{
      const next=await access.read()
      baseline.current=next;setBaselineTime(next.mtimeMs);openDocument(next.content,initialName)
      setFileState('idle');setFileStatus('Reloaded from workspace.')
    }catch(err){setFileStatus('Reload failed: '+String(err instanceof Error?err.message:err))}
    finally{filePending.current=false;setReloading(false)}
  }
  useEffect(()=>{
    onToolbarState?.({modes:true,mode:mode==='Preview'?'preview':'edit',dirty,editable:Boolean(access)&&validMtime(baselineTime),saveState:reloading?'saving':fileState})
  },[onToolbarState,mode,dirty,access,baselineTime,fileState,reloading])
  useEffect(()=>{
    onToolbarControls?.({setMode:next=>setMode(next==='preview'?'Preview':'Visual'),save:()=>{void save()}})
    return ()=>onToolbarControls?.(null)
  },[onToolbarControls,save])
  useEffect(()=>{
    if(!access||!dirty)return
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''}
    window.addEventListener('beforeunload',warn)
    return ()=>window.removeEventListener('beforeunload',warn)
  },[access,dirty])
  const focusStudio=useCallback(()=>studioRef.current?.focus({preventScroll:true}),[])
  const closeOverlays=()=>{setActionsOpen(false);setTemplatesOpen(false);setExportOpen(false);setStyleOpen(false);setFamiliesOpen(false);setInspectionOpen(false);setCandidateBase(undefined);setMarkdownOpen(false);setMarkdownFile(undefined);setConflictReview(undefined);setWorkspacePicker(undefined);setCanvasOverlayReset(v=>v+1)}
  const openPicker=(kind:'open'|'save')=>{closeOverlays();setWorkspacePicker(kind)}
  const commands:Command[]=[
    ...((mode==='Visual'||mode==='Split'&&(!compact||splitPane==='visual'))&&flow.ok&&flow.kind==='flowchart'?canvasCommands.current.map(c=>({...c,run:()=>{const active=canvasCommands.current.find(x=>x.id===c.id);if(active&&!active.disabled)active.run()}})):[]),
    ...(['Visual','Source','Split','Preview'] as Mode[]).map(m=>({id:m,label:t(('Show '+m) as Parameters<typeof translate>[1]),keywords:'show '+m,run:()=>setMode(m)})),
    {id:'undo',label:t('Undo'),keywords:'undo',disabled:!history.past.length||busy||fileBusy,run:undo},
    {id:'redo',label:t('Redo'),keywords:'redo',disabled:!history.future.length||busy||fileBusy,run:redo},
    {id:'open',label:t('Open from Workspace'),keywords:'open from workspace file recent',disabled:!workspaceContext||busy||fileBusy,run:()=>openPicker('open')},
    {id:'save',label:t('Save'),keywords:'save',disabled:(!access&&!workspaceContext)||busy||fileBusy||!!access&&saveDisabled,run:()=>access?void save():openPicker('save')},
    {id:'saveas',label:t('Save As'),keywords:'save as',disabled:!workspaceContext||busy||fileBusy,run:()=>openPicker('save')},
    {id:'style-studio',label:t('Style Studio'),keywords:'style studio theme palette look colors',disabled:busy||fileBusy,run:()=>{closeOverlays();setStyleOpen(true)}},
    {id:'families',label:t('Diagram families'),keywords:'diagram families types examples catalog',run:()=>{closeOverlays();setFamiliesOpen(true)}},
    {id:'new',label:t('New diagram from template'),keywords:'new diagram from template',disabled:!!workspace||busy,run:()=>{closeOverlays();setTemplateQuery('');setTemplatesOpen(true)}},
    {id:'inspect',label:t('Inspect diagram'),keywords:'inspect diagram',run:()=>{closeOverlays();setInspectionOpen(true)}},
    {id:'review',label:t('Review / format / convert diagram'),keywords:'review format convert diagram',disabled:busy||fileBusy,run:()=>{closeOverlays();setCandidateBase(scope())}},
    {id:'mmd',label:t('Export Mermaid MMD'),keywords:'export mermaid mmd',run:()=>download(filename,source,'text/plain;charset=utf-8')},
    {id:'md',label:t('Export Markdown'),keywords:'export markdown',run:()=>download(baseName+'.md',markdownFence(source),'text/markdown;charset=utf-8')},
    {id:'svg',label:t('Export SVG'),keywords:'export svg',disabled:!exportSvg,run:()=>download(baseName+'.svg',exportSvg,'image/svg+xml')},
    {id:'png',label:t('Export PNG'),keywords:'export png',disabled:exportBusy||!exportSvg,run:()=>void exportPng()},
    {id:'copy',label:t('Copy Mermaid source'),keywords:'copy mermaid source',run:()=>void copy(source)},
    {id:'expand',label:t(expanded?'Restore Studio':'Expand Studio'),keywords:expanded?'restore studio':'expand studio',run:()=>setExpanded(v=>!v)},
    {id:'focus-canvas',label:t(focusCanvas?'Standard layout':'Focus canvas'),keywords:focusCanvas?'standard layout':'focus canvas',disabled:autoCompact||expanded,run:()=>setFocusCanvas(v=>!v)},
    ...(['host','light','dark'] as Theme[]).map(theme=>({id:'theme-'+theme,label:t(('Theme '+theme) as Parameters<typeof translate>[1]),keywords:'theme '+theme,run:()=>setTheme(theme)}))
  ]
  return <section ref={studioRef} tabIndex={-1} data-compact={compact?'true':'false'} lang={locale} data-mg-theme={theme} className={'dsh-mermaid-studio'+(expanded?' mg-expanded':'')} onKeyDown={e=>{
    if(e.key==='Escape'&&workspacePicker){return}
    if(e.key==='Escape'&&conflictReview){e.stopPropagation();setConflictReview(undefined);focusStudio();return}
    if(e.key==='Escape'&&candidateBase){e.stopPropagation();setCandidateBase(undefined);focusStudio();return}
    if(e.key==='Escape'&&markdownOpen){e.stopPropagation();setMarkdownOpen(false);setMarkdownFile(undefined);focusStudio();return}
    if(e.key==='Escape'&&styleOpen){e.stopPropagation();setStyleOpen(false);focusStudio();return}
    if(e.key==='Escape'&&familiesOpen){e.stopPropagation();closeFamilies();return}
    if(e.key==='Escape'&&commandsOpen){e.stopPropagation();setCommandsOpen(false);focusStudio();return}
    if(e.key==='Escape'&&templatesOpen){e.stopPropagation();setTemplatesOpen(false);focusStudio();return}
    if(e.key==='Escape'&&inspectionOpen){e.stopPropagation();setInspectionOpen(false);focusStudio();return}
    if(e.key==='Escape'&&exportOpen){e.stopPropagation();setExportOpen(false);focusStudio();return}
    if(e.key==='Escape'&&actionsOpen){e.stopPropagation();setActionsOpen(false);focusStudio();return}
    if(e.key==='Escape'&&expanded){setExpanded(false);return}
    if(!e.nativeEvent.isComposing&&!e.altKey&&(e.ctrlKey||e.metaKey)){
      const key=e.key.toLowerCase()
      if(key==='s'&&(access||workspaceContext)){e.preventDefault();e.stopPropagation();if(!busy&&!fileBusy){if(workspaceContext&&(e.shiftKey||!access))openPicker('save');else void save()}return}
      if(key==='k'&&!e.shiftKey){e.preventDefault();e.stopPropagation();if(commandsOpen){setCommandsOpen(false);focusStudio()}else if(!fileBusy){closeOverlays();setCommandsOpen(true)}return}
      if(key==='o'&&workspaceContext&&!e.shiftKey){e.preventDefault();e.stopPropagation();if(!busy&&!fileBusy)openPicker('open');return}
    }
    if(e.target instanceof HTMLElement && (e.target.matches('input,textarea,select')||e.target.isContentEditable))return
    if(!(e.ctrlKey||e.metaKey))return
    if(e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo()}
    else if(e.key.toLowerCase()==='y'){e.preventDefault();redo()}
  }}>
    <style>{flowStyles}</style><style>{styles}</style>
    <header className="mg-toolbar mg-studio-header">
      <div className="mg-document-title"><strong>Mermaid Studio</strong><span className="mg-muted" title={workspace?.path??filename}>{filename}{dirty?" •":""}</span>{workspace&&<span className="mg-muted mg-save-reason" data-testid="workspace-save-reason" title={saveLabel} aria-live="polite">{saveLabel}</span>}</div>
      <div className="mg-primary-actions">{!workspace&&workspaceContext&&<button type="button" aria-label={t('Quick save to workspace')} disabled={busy||fileBusy} onClick={()=>openPicker('save')}>{t('Save')}</button>}{workspace&&<button type="button" disabled={saveDisabled} title={saveLabel} onClick={()=>void save()}>{t(fileState==='saving'?'Saving…':'Save')}</button>}
      <button type="button" onClick={undo} disabled={!history.past.length||busy||fileBusy} >{t('Undo')}</button>
      <button type="button" onClick={redo} disabled={!history.future.length||busy||fileBusy} >{t('Redo')}</button>
      {!autoCompact&&!expanded&&<button type="button" className="mg-focus-toggle" aria-pressed={focusCanvas} onClick={()=>setFocusCanvas(v=>!v)}>{t(focusCanvas?'Standard layout':'Focus canvas')}</button>}
      <button type="button" className="mg-quick-expand" aria-pressed={expanded} title={t(expanded?'Restore':'Expand')} onClick={()=>setExpanded(v=>!v)}>{t(expanded?'Restore':'Expand')}</button>
      {compact&&<button type="button" aria-expanded={actionsOpen} aria-label={t('Studio actions')} onClick={()=>setActionsOpen(v=>!v)}>{t('More')}</button>}</div>
      {compact&&actionsOpen&&<button type="button" className="mg-menu-backdrop" aria-label={t('Close Studio actions')} onClick={()=>{setActionsOpen(false);setExportOpen(false);focusStudio()}}/>}
      <div className="mg-studio-actions" hidden={compact&&!actionsOpen} aria-label={t('Studio action panel')} onClick={e=>{if(compact&&e.target instanceof Element&&e.target.closest('button:not(:disabled)')&&!e.target.closest('[data-keep-menu]')){setActionsOpen(false);setExportOpen(false)}}}>
      <button type="button" disabled={fileBusy} aria-pressed={commandsOpen} onClick={()=>{const next=!commandsOpen;closeOverlays();setCommandsOpen(next)}}>{t('Commands')}</button>
      <button type="button" disabled={busy||fileBusy} onClick={()=>{closeOverlays();setStyleOpen(true)}}>{t('Style Studio')}</button>
      {workspaceContext&&<><button type="button" disabled={busy||fileBusy} onClick={()=>openPicker('open')}>{t('Open from Workspace')}</button><button type="button" disabled={busy||fileBusy} onClick={()=>openPicker('save')}>{t(workspace?'Save As':'Save to Workspace')}</button></>}
      {onChooseFence&&<button type="button" disabled={busy||fileBusy} onClick={()=>{if(!dirty||window.confirm('Discard unsaved changes to this block? Export the draft first if needed.'))onChooseFence()}}>{t('Choose Mermaid block')}</button>}
      {!workspace&&<button type="button" disabled={busy} onClick={()=>{closeOverlays();setTemplateQuery('');setTemplatesOpen(true)}} >{t('New')}</button>}
      {!workspace&&<button type="button" disabled={busy} aria-pressed={templatesOpen} onClick={()=>{const next=!templatesOpen;closeOverlays();if(next){setTemplateQuery('');setTemplatesOpen(true)}}} >{t('Templates')}</button>}
      {!workspace&&<button type="button" disabled={busy} onClick={()=>{if(source===savedSource.current||window.confirm('Replace the current draft? Export it first if needed.'))input.current?.click()}} >{t('Import')}</button>}
      {workspace&&<><button type="button" disabled={busy||fileBusy} onClick={()=>void reload()}>{t(reloading?'Reloading…':'Reload')}</button>{!workspace.markdown&&<button type="button" disabled={busy||fileBusy||!dirty||!validMtime(baselineTime)} onClick={()=>void compareDisk()} >{t('Compare disk')}</button>}</>}
      <input ref={input} hidden type="file" accept=".mmd,.mermaid,.txt,.md,.markdown,.json" onChange={async e=>{
        const el=e.currentTarget;const f=el.files?.[0];el.value=''
        if(!f)return
        if(/\.(md|markdown)$/i.test(f.name)){closeOverlays();setMarkdownFile(f);setMarkdownOpen(true);return}
        const backup=/\.json$/i.test(f.name)
        if(f.size>(backup?MAX_BACKUP_BYTES:100_000)){setIssue(backup?'Backup exceeds 500 KB.':'File exceeds 100 KB.');return}
        try{const base=revision.current;const text=await f.text();if(revision.current!==base||mutationPending.current){setIssue('Draft changed while reading the file. Import again.');return}
          if(backup){const data=readBackup(text);if(!window.confirm('Recover this backup as a standalone draft?'))return;openDocument(data.source,data.filename);setSaved(data.original);savedSource.current=data.original;setMode('Source')}
          else{ensureTextSize(text);openDocument(text,f.name)}
        }catch(err){setIssue(String(err instanceof Error?err.message:err))}
      }}/>
      {!workspace&&<><button type="button" disabled={busy} aria-pressed={markdownOpen} onClick={()=>{const next=!markdownOpen;closeOverlays();if(next){setMarkdownFile(undefined);setMarkdownOpen(true)}}}>{t('Import Markdown')}</button><button type="button" disabled={busy} onClick={()=>backupInput.current?.click()}>{t('Recover draft')}</button></>}
      {markdownBinding&&<button type="button" onClick={()=>{try{download(markdownBinding.filename.replace(/\.(md|markdown)$/i,'')+'-edited.md',exportMarkdown(markdownBinding,source),'text/markdown;charset=utf-8');setExportStatus('Updated Markdown copy exported.')}catch(err){setIssue(String(err instanceof Error?err.message:err))}}}>{t('Export updated Markdown')}</button>}
      <button type="button" onClick={()=>{try{download(baseName+'.mermaid-draft.json',createBackup(filename,source,saved),'application/json');setExportStatus('Draft backup exported. Keep this file private.')}catch(err){setIssue(String(err instanceof Error?err.message:err))}}}>{t('Backup draft')}</button>
      {!workspace&&<input ref={backupInput} type="file" hidden accept=".json,application/json" onChange={async e=>{
        const el=e.currentTarget,file=el.files?.[0];el.value='';if(!file)return
        if(file.size>MAX_BACKUP_BYTES){setIssue('Backup exceeds 500 KB.');return}
        try{const before=revision.current,backup=readBackup(await file.text());if(revision.current!==before||mutationPending.current){setIssue('Draft changed during recovery. Retry.');return}
          if(!window.confirm('Recover the selected backup as a standalone draft? No workspace file will be written.'))return
          openDocument(backup.source,backup.filename);setSaved(backup.original);savedSource.current=backup.original;setMode('Source');setExportStatus('Recovered draft. Original baseline retained for comparison.')
        }catch(err){setIssue(String(err instanceof Error?err.message:err))}
      }}/>}


      <button type="button" data-keep-menu aria-expanded={exportOpen} onClick={()=>setExportOpen(v=>!v)}>{t('Export')}</button>
      <div className="mg-export-options" hidden={compact&&!exportOpen}>
      <button type="button" onClick={()=>download(filename,source,'text/plain;charset=utf-8')}>MMD ↓</button>
      <button type="button" disabled={!exportSvg} onClick={()=>download(filename.replace(/\.[^.]+$/,'')+'.svg',exportSvg,'image/svg+xml')}>SVG ↓</button>
      <button type="button" disabled={exportBusy||!exportSvg} onClick={()=>void exportPng()}>{exportBusy?'PNG…':'PNG ↓'}</button>
      <button type="button" onClick={()=>download(baseName+'.md',markdownFence(source),'text/markdown;charset=utf-8')}>MD ↓</button>
      <button type="button" onClick={()=>void copy(source)} >{t('Copy MMD')}</button><button type="button" onClick={()=>void copy(markdownFence(source))} >{t('Copy MD')}</button></div>
      <button type="button" className="mg-menu-expand" aria-pressed={expanded} onClick={()=>setExpanded(v=>!v)}>{t(expanded?'Restore':'Expand')}</button>

      <button type="button" aria-pressed={inspectionOpen} onClick={()=>{const next=!inspectionOpen;closeOverlays();if(next)setInspectionOpen(true)}} >{t('Inspect')}</button><button type="button" aria-pressed={Boolean(candidateBase)} disabled={busy||fileBusy} onClick={()=>{const next=!candidateBase;closeOverlays();if(next)setCandidateBase(scope())}} >{t('Review change')}</button>
          <div className="mg-preferences"><label>{t('Language')} <select aria-label={t('Language')} value={locale} onChange={e=>setLocale(e.target.value as Locale)}><option value="en">English</option><option value="vi">Tiếng Việt</option></select></label><label>{t('Theme')} <select aria-label={t('Theme')} value={theme} onChange={e=>setTheme(e.target.value as Theme)}><option value="host">{t('Host')}</option><option value="light">{t('Light')}</option><option value="dark">{t('Dark')}</option></select></label><button type="button" onClick={()=>{if(window.confirm(locale==='vi'?'Khôi phục cấu hình giao diện mặc định?':'Reset Studio preferences?'))resetStudioPreferences()}}>{locale==='vi'?'Đặt lại cấu hình':'Reset preferences'}</button>{preferencesStorageFailed()&&<small role="status">{locale==='vi'?'Không thể lưu cấu hình trên trình duyệt này.':'Preferences could not be saved in this browser.'}</small>}</div>

      </div>
    </header>
    <nav className="mg-toolbar mg-mode-tabs" aria-label={t('Editor mode')}>{(['Visual','Source','Split','Preview'] as Mode[]).map(m=>
      <button type="button" key={m} aria-pressed={mode===m} onClick={()=>setMode(m)} >{t(m)}</button>)}<button ref={familiesTrigger} type="button" className="mg-families-trigger" aria-expanded={familiesOpen} aria-label={t('Diagram families')} onClick={()=>{const next=!familiesOpen;closeOverlays();if(next)setFamiliesOpen(true)}}>{t('Diagram families')} ({FAMILIES.length})</button></nav>

    {compact&&mode==='Split'&&<div className="mg-split-switch" aria-label={t('Split pane')}><button type="button" aria-pressed={splitPane==='visual'} onClick={()=>setSplitPane('visual')}>{t('Diagram')}</button><button type="button" aria-pressed={splitPane==='source'} onClick={()=>setSplitPane('source')}>{t('Code')}</button></div>}
    {styleOpen&&<StyleStudio key={documentKey} source={source} locale={locale} onClose={()=>{setStyleOpen(false);focusStudio()}} onApply={(next,base)=>{if(sourceRef.current!==base||filePending.current||mutationPending.current)return false;try{ensureTextSize(next)}catch{return false}commit(next);return true}}/>}
    {familiesOpen&&<DiagramFamilies kind={flow.kind} locale={locale} onClose={closeFamilies} onNew={workspaceContext?.newDiagram?kind=>{try{workspaceContext.newDiagram!(kind);closeFamilies()}catch(err){setIssue(String(err instanceof Error?err.message:err))}}:undefined} onUse={!workspace&&!busy&&!fileBusy?family=>{if(sourceRef.current!==savedSource.current&&!window.confirm('Replace the current draft with this template? Export it first if needed.'))return;openDocument(family.template.source,family.template.id+'.mmd');setMode(family.visual?'Visual':'Source');closeFamilies()}:undefined} onDownload={family=>download(family.template.id+'.mmd',family.template.source,'text/plain;charset=utf-8')}/>}
    {commandsOpen&&<CommandPalette locale={locale} commands={commands} onClose={()=>{setCommandsOpen(false);focusStudio()}}/>}
    {workspacePicker&&workspaceContext&&<WorkspacePicker key={workspacePicker+recentKey} locale={locale} context={{...workspaceContext,open:path=>{setRecentState(v=>({key:recentKey,paths:rememberRecent(v.key===recentKey?v.paths:[],path)}));workspaceContext.open(path)}}} recent={recent} mode={workspacePicker} currentPath={workspace?.path} source={source} filename={filename} busy={busy||fileBusy} onClose={()=>{setWorkspacePicker(undefined);focusStudio()}}/>}
    {!workspace&&templatesOpen&&<div className="mg-template-picker" aria-label={t('Diagram templates')}>
      {compact&&<div className="mg-mobile-sheet-heading"><strong>{t('Templates')}</strong><button type="button" onClick={()=>{setTemplatesOpen(false);focusStudio()}}>{t('Close templates')}</button></div>}
      <label className="mg-template-search">{t('Search templates')}<input ref={templateSearch} value={templateQuery} onChange={e=>setTemplateQuery(e.target.value)} placeholder={t('Diagram type')}/></label><label className="mg-template-search"><input type="checkbox" checked={favoriteOnly} onChange={e=>setFavoriteOnly(e.target.checked)}/>{t('Favorites only')}</label>
      {!favoriteOnly&&('workflow design ads data professional'.includes(templateQuery.trim().toLowerCase()))&&<div className="mg-template-card"><button type="button" disabled={busy} onClick={()=>{if(source!==savedSource.current&&!window.confirm('Replace the current draft with this template? Export it first if needed.'))return;try{openDocument(workflowDesignTemplate(),'workflow-design.mmd');setMode('Visual');setTemplatesOpen(false);focusStudio()}catch(e){setIssue(String(e instanceof Error?e.message:e))}}}><strong>Workflow design</strong><span>{t('Grouped channels, data, decisions and notes')}</span><small>{t('Advanced Design + Studio layout')}</small></button></div>}
      {[...DIAGRAMS].sort((a,b)=>Number(favorites.includes(b.kind))-Number(favorites.includes(a.kind))).flatMap(d=>d.template&&(!favoriteOnly||favorites.includes(d.kind))&&(d.label+' '+d.template.label+' '+d.kind).toLowerCase().includes(templateQuery.trim().toLowerCase())?[<div className="mg-template-card" key={d.kind}><button type="button" disabled={busy} onClick={()=>{
        if(source!==savedSource.current&&!window.confirm('Replace the current draft with this template? Export it first if needed.'))return
        const template=d.template!
        openDocument(template.source,template.id+'.mmd');setMode(d.visual?'Visual':'Source');setTemplatesOpen(false);focusStudio()
      }}><strong>{d.label}</strong><span>{d.template.label}</span><small>{t(d.visual?'Visual + Source':'Source + Preview')}</small></button><button type="button" className="mg-template-favorite" aria-label={t('Favorite')+' '+d.label} aria-pressed={favorites.includes(d.kind)} onClick={()=>setFavorites(v=>v.includes(d.kind)?v.filter(k=>k!==d.kind):[...v,d.kind])}>{favorites.includes(d.kind)?'★':'☆'}</button></div>]:[])}
    </div>}
    {markdownOpen&&!workspace&&<MarkdownPicker initialFile={markdownFile} locale={locale} busy={busy} onClose={()=>{setMarkdownOpen(false);setMarkdownFile(undefined);focusStudio()}} onOpen={(text,binding)=>{
      if(mutationPending.current)return
      if(sourceRef.current!==savedSource.current&&!window.confirm('Replace the current draft with this Markdown fence? Export it first if needed.'))return
      openDocument(text,binding.filename.replace(/\.(md|markdown)$/i,'')+'.mmd');setMarkdownBinding(binding);setMode('Visual');focusStudio()
    }}/>}
    {inspection&&<section tabIndex={-1} className="mg-inspection" aria-label={t('Diagram inspection')}>
      <div className="mg-panel-heading"><strong>{inspection.label} {t('inspection')}</strong><button ref={inspectionClose} type="button" onClick={()=>{setInspectionOpen(false);focusStudio()}} >{t('Close inspection')}</button></div>
      <div>{t('Security:')} {inspection.security} · {t('Adapter:')} {inspection.adapter} · {t('Renderer:')} {t(inspection.security==='blocked'?'blocked':preview.source!==source?'not checked':preview.error?'unavailable':'valid preview')}</div>
      <div>{inspection.bytes} {t('bytes')} · {inspection.lines} {t('lines')}</div>
      <div className="mg-inspection-metrics">{Object.entries(inspection.metrics).map(([key,value])=><span key={key}>{key}: {value}</span>)}</div>
      {inspection.diagnostics.map((d,i)=><p key={i}>{d.stage}: {d.message}</p>)}
      {inspection.insights.map((insight,i)=><p key={i}>{insight}</p>)}
    </section>}
    {candidateBase&&<CandidateEditor base={candidateBase} current={scope()} locale={locale} busy={busy||fileBusy} onClose={()=>{setCandidateBase(undefined);focusStudio()}} onApply={applyCandidate}/>}
    {conflictReview&&<WorkspaceConflictEditor review={conflictReview} locale={locale} busy={busy||fileBusy} stale={revision.current!==conflictReview.revision||source!==conflictReview.draft||!baseline.current||!sameSnapshot(baseline.current,conflictReview.original)} onClose={()=>{setConflictReview(undefined);focusStudio()}} onApply={adoptConflict}/>}
    {fileStatus&&<div className="mg-status" role="status">{fileStatus}</div>}
    {workspace&&!validMtime(baselineTime)&&<div className="mg-status" role="status">{t('No reliable file revision. Saving disabled; reload or export the draft.')}</div>}
    {issue && <div className="mg-status" role="alert">{issue}</div>}
    {exportStatus&&<div className="mg-status" role="status">{exportStatus}</div>}
    {preview.source===source && preview.error && <div className="mg-status" role="status"><strong>{t('Mermaid validation:')} </strong>{preview.error}{errorLine&&<button type="button" onClick={()=>{if(mode!=='Source'&&mode!=='Split')setMode('Source');setSplitPane('source');setJump(prev=>({line:errorLine,request:(prev?.request??0)+1}))}}>{t('Go to line')} {errorLine}</button>}</div>}
    <main className={'mg-workspace mg-mode-'+mode.toLowerCase()}>
      {(mode==='Visual'||mode==='Split'&&(!compact||splitPane==='visual')) && (flow.ok ?
        (flow.kind==='flowchart'?<Canvas commandsRef={canvasCommands} compact={compact} locale={locale} fitKey={expanded} overlayReset={canvasOverlayReset} key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit} memory={memory} layoutHistory={layoutHistory} source={source} onLayoutChange={updateLayoutDraft} persistLayout={persistLayout} onDesignChange={applyDesign}/>:<StructuredEditorShell key={documentKey+':'+flow.kind} locale={locale} overlayReset={canvasOverlayReset} preview={<Preview svg={preview.source===source?preview.svg:''} locale={locale}/>} >{flow.kind==='sequence'?<SequenceEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='state'?<StateEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='mindmap'?<MindmapEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='gantt'||flow.kind==='kanban'?<PlanningEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='architecture'||flow.kind==='block'?<LayoutDiagramEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='pie'||flow.kind==='xy'||flow.kind==='radar'||flow.kind==='sankey'||flow.kind==='quadrant'?<ChartEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='journey'||flow.kind==='timeline'?<StoryEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='gitgraph'||flow.kind==='packet'||flow.kind==='treemap'?<DataDiagramEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:flow.kind==='requirement'||flow.kind==='c4'?<SystemDiagramEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:'betaRows' in flow.ir?<BetaEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>:<RecordEditor key={documentKey} ir={flow.ir} onChange={mutate} busy={busy||fileBusy||!canEdit}/>}</StructuredEditorShell>) :
        <div className="mg-fallback"><p>{flow.reason}</p><button type="button" onClick={()=>setMode('Source')} >{t('Open Source')}</button></div>)}
      {(mode==='Source'||mode==='Split'&&(!compact||splitPane==='source')) && <SourceEditor source={source} onChange={commit} readOnly={fileBusy} jump={jump} locale={locale}/>}
      {mode==='Preview' && <Preview svg={exportSvg} layoutChoice={layoutPreviewAvailable?previewLayout:undefined} onLayoutChoice={setPreviewLayout} locale={locale}/>}
    </main>
    <footer className="mg-toolbar mg-muted mg-studio-footer"><span>{flow.label} · {t(flow.ok?'Visual adapter':'Source only')}</span><span className="mg-render-status">{t(preview.source!==source?'Validating…':preview.error?'Preview unavailable':'Mermaid valid · Local rendering')}</span>
      <span className="mg-file-state">{t(workspace?(dirty?'Workspace · Unsaved changes':'Workspace · Saved baseline'):'Standalone draft · Import/export')}</span></footer>
  </section>
}
